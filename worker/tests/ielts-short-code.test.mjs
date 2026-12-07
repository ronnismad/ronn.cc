// Run with Node 24: node --test worker/tests/ielts-short-code.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import { IeltsCodeAliases } from '../ielts-code-aliases.mjs';
import { newCode, normalizeCode } from '../ielts-short-code.mjs';

// Exercise the deployed route with a fixture key pair and real Web Crypto.
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const publicKey = await crypto.subtle.exportKey('jwk', pair.publicKey);
publicKey.kid = 'test-key';
const hooks = registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('/worker/ielts-verification-key.json')) {
      return { format: 'json', source: JSON.stringify(publicKey), shortCircuit: true };
    }
    return nextLoad(url, context);
  }
});
const { default: worker } = await import('../ielts.mjs');
hooks.deregister();

const origin = 'https://ronn.cc';
const path = '/english/tests/api/';
const issued = Math.floor(Date.now() / 1000);
const quickKey = crypto.getRandomValues(new Uint8Array(32));
const fullKey = crypto.getRandomValues(new Uint8Array(32));
const encode = data => Buffer.from(data).toString('base64url');

async function signed(scope, { exp = issued + 900, purpose } = {}) {
  const header = encode(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: publicKey.kid }));
  const claims = encode(JSON.stringify({
    iss: 'ronn.cc/english/tests', iat: Math.min(exp - 1, issued), exp, jti: crypto.randomUUID(), scope,
    purpose, keys: { quick30: encode(quickKey), full: encode(fullKey) }
  }));
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, pair.privateKey,
    new TextEncoder().encode(header + '.' + claims));
  return header + '.' + claims + '.' + encode(signature);
}

function fixture(t) {
  const database = new DatabaseSync(':memory:');
  t.after(() => database.close());
  let alarm = null;
  const aliases = new IeltsCodeAliases({ storage: {
    sql: { exec: (statement, ...values) => {
      const query = database.prepare(statement);
      const rows = query.columns().length ? query.all(...values) : (query.run(...values), []);
      return { toArray: () => rows };
    } },
    getAlarm: async () => alarm, setAlarm: async value => { alarm = value; }
  } });
  const env = {
    IELTS_CODE_RATE: { limit: async () => ({ success: true }) },
    IELTS_CODE_ALIASES: { idFromName: x => x, get: () => aliases },
    ASSETS: { fetch: async request => {
      const name = new URL(request.url).pathname.split('/').at(-1);
      const raw = name === 'quick30-bank.bin' ? quickKey : fullKey;
      const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const cipher = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(name) }, key, new TextEncoder().encode('fixture: ' + name));
      return new Response(new Blob([iv, cipher]));
    } }
  };
  const post = (route, body, headers = {}) => worker.fetch(new Request(origin + path + route, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body)
  }), env);
  const issue = token => post('access/issue', { token }, { Origin: 'null', 'Sec-Fetch-Site': 'cross-site' });
  const redeem = (code, mode) => post('access', { code, mode });
  const bank = (mode, cookie) => worker.fetch(new Request(origin + path + 'bank?mode=' + mode,
    { headers: cookie ? { Cookie: cookie } : {} }), env);
  return { database, aliases, env, post, issue, redeem, bank, alarm: () => alarm };
}

test('codes use exactly ten case-insensitive, unambiguous characters', () => {
  for (let i = 0; i < 200; i++) {
    const code = newCode();
    assert.match(code, /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/);
    assert.equal(normalizeCode(code.toLowerCase()), code);
  }
  for (const invalid of ['A'.repeat(9), 'A'.repeat(11), '0123456789', 'KABCDEFGH2', 'AAAA-AAAAA', null])
    assert.equal(normalizeCode(invalid), null);
});

test('only authorized issuance accepts valid signed tokens; repeat issuance is idempotent', async t => {
  const { post, issue, alarm } = fixture(t);
  const token = await signed('quick30', { purpose: 'ielts-short-code' });
  assert.equal((await post('access/issue', { token })).status, 403);
  const denied = await post('access/issue', { token }, { Origin: 'https://example.org' });
  assert.equal(denied.status, 403);
  assert.equal(denied.headers.has('Access-Control-Allow-Origin'), false);
  assert.equal((await issue(await signed('quick30'))).status, 403);
  const expired = await issue(await signed('full', { exp: issued - 30, purpose: 'ielts-short-code' }));
  assert.equal(expired.status, 403);
  assert.equal(expired.headers.get('Access-Control-Allow-Origin'), 'null');
  assert.equal((await issue('unsigned')).status, 403);

  const response = await issue(token);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('Cache-Control'), /no-store/);
  const first = await response.json();
  assert.match(first.code, /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/);
  assert.equal(first.expires, issued + 900);
  assert.equal(first.scope, 'quick30');
  assert.deepEqual(await (await issue(token)).json(), first);
  assert.ok(alarm() > Date.now());
});

test('short code unlocks only the correct encrypted materials, alongside legacy codes', async t => {
  const { issue, redeem, bank, env } = fixture(t);
  const limited = await signed('quick30', { purpose: 'ielts-short-code' });
  const { code } = await (await issue(limited)).json();
  assert.equal((await redeem(limited, 'quick30')).status, 403);
  assert.equal((await redeem(code, 'full')).status, 403);
  const access = await redeem(code.toLowerCase(), 'quick30');
  assert.equal(access.status, 200);
  const cookies = access.headers.getSetCookie();
  assert.equal(cookies.length, 1);
  assert.match(cookies[0], /^ronn_ielts_quick30=.*; HttpOnly; Secure; SameSite=Strict;/);
  const cookie = cookies[0].split(';')[0];
  assert.equal((await bank('full', cookie)).status, 403);
  assert.equal(await (await bank('quick30', cookie)).text(), 'fixture: quick30-bank.bin');
  const all = await signed('all');
  const both = await (await issue(await signed('all', { purpose: 'ielts-short-code' }))).json();
  assert.equal((await redeem(both.code, 'full')).headers.getSetCookie().length, 2);

  delete env.IELTS_CODE_ALIASES;
  delete env.IELTS_CODE_RATE;
  assert.equal((await redeem(code, 'quick30')).status, 503);
  assert.equal((await redeem(all, 'full')).status, 200);
});

test('rate limit, reject unknown or expired aliases, and delete expired secrets', async t => {
  const { issue, redeem, database, aliases, env } = fixture(t);
  assert.equal((await redeem('AAAAAAAAAA', 'quick30')).status, 403);
  const proof = await signed('quick30', { purpose: 'ielts-short-code' });
  const { code } = await (await issue(proof)).json();
  env.IELTS_CODE_RATE.limit = async () => ({ success: false });
  const limited = await redeem(code, 'quick30');
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '60');
  const keys = [];
  env.IELTS_CODE_RATE.limit = async ({ key }) => { keys.push(key); return { success: key.startsWith('redeem:') }; };
  assert.equal((await issue(proof)).status, 429);
  assert.equal((await redeem(code, 'quick30')).status, 200);
  assert.deepEqual(keys, ['issue:unknown', 'redeem:unknown']);
  env.IELTS_CODE_RATE.limit = async () => ({ success: true });
  database.prepare('UPDATE codes SET expires = ? WHERE code = ?').run(issued - 1, code);
  assert.equal((await redeem(code, 'quick30')).status, 403);
  await aliases.alarm();
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM codes').get().count, 0);
});

test('preflight permits only JSON POSTs from opaque origins without credentials', async t => {
  const { env } = fixture(t);
  const preflight = (source, method = 'POST', headers = 'content-type') => worker.fetch(new Request(origin + path + 'access/issue', {
    method: 'OPTIONS', headers: { Origin: source, 'Access-Control-Request-Method': method,
      'Access-Control-Request-Headers': headers }
  }), env);
  const ok = await preflight('null');
  assert.equal(ok.status, 204);
  assert.equal(ok.headers.get('Access-Control-Allow-Origin'), 'null');
  assert.equal(ok.headers.get('Access-Control-Allow-Methods'), 'POST');
  assert.equal(ok.headers.get('Access-Control-Allow-Headers'), 'Content-Type');
  assert.equal(ok.headers.has('Access-Control-Allow-Credentials'), false);
  assert.equal((await preflight('null', 'GET')).status, 403);
  assert.equal((await preflight('null', 'POST', 'authorization')).status, 403);
  const wrongOrigin = await preflight('https://example.org');
  assert.equal(wrongOrigin.status, 403);
  assert.equal(wrongOrigin.headers.has('Access-Control-Allow-Origin'), false);
});
