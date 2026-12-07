import publicKey from './ielts-verification-key.json' with { type: 'json' };
import { assessWriting } from './writing.mjs';
import { aliasService, issuePurpose, normalizeCode } from './ielts-short-code.mjs';
export { IeltsCodeAliases } from './ielts-code-aliases.mjs';
export { WritingBudget } from './writing-budget.mjs';

const tests = '/english/tests/';
const issuer = 'ronn.cc/english/tests';
const modes = ['quick30', 'full'];
const utf8 = new TextEncoder();
const privateHeaders = { 'Cache-Control': 'private, no-store', 'Vary': 'Cookie', 'X-Content-Type-Options': 'nosniff' };
let verificationKey;

function json(data, status = 200, extraHeaders = {}) {
  return Response.json(data, { status, headers: { ...privateHeaders, ...extraHeaders } });
}
function decode(segment) {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) throw new Error('Invalid encoding');
  const raw = atob(segment.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, ch => ch.charCodeAt(0));
}
function canUse(claims, mode) {
  return claims && (claims.scope === mode || claims.scope === 'all' || claims.scope === 'both');
}

async function verify(code) {
  if (typeof code !== 'string' || code.length > 2300) return null;
  const pieces = code.split('.');
  if (pieces.length !== 3) return null;
  try {
    const [head, body, signature] = pieces;
    const header = JSON.parse(new TextDecoder().decode(decode(head)));
    if (header.alg !== 'ES256' || header.typ !== 'JWT' || header.kid !== publicKey.kid) return null;
    verificationKey ??= crypto.subtle.importKey('jwk', publicKey, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    const sig = decode(signature);
    if (sig.length !== 64 || !await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' },
      await verificationKey, sig, utf8.encode(head + '.' + body))) return null;
    const claims = JSON.parse(new TextDecoder().decode(decode(body)));
    const now = Math.floor(Date.now() / 1000);
    if (claims.iss !== issuer || ![...modes, 'all', 'both'].includes(claims.scope) ||
        !Number.isSafeInteger(claims.iat) || !Number.isSafeInteger(claims.exp) ||
        claims.iat > now + 120 || claims.exp <= now || claims.exp <= claims.iat ||
        typeof claims.jti !== 'string' || !claims.jti || !claims.keys ||
        decode(claims.keys.quick30).length !== 32 ||
        (claims.scope !== 'quick30' && decode(claims.keys.full).length !== 32)) return null;
    return claims;
  } catch {
    return null;
  }
}
const cookieFor = mode => 'ronn_ielts_' + mode;
function cookie(request, mode) {
  const name = cookieFor(mode) + '=';
  const entry = (request.headers.get('Cookie') || '').split(';').map(s => s.trim()).find(s => s.startsWith(name));
  return entry ? entry.slice(name.length) : '';
}
async function authorized(request, acceptable) {
  for (const mode of acceptable) {
    const claims = await verify(cookie(request, mode));
    if (canUse(claims, mode)) return claims;
  }
  return null;
}

function inputGuard(request, url) {
  if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405, { Allow: 'POST' });
  if ((request.headers.has('Origin') && request.headers.get('Origin') !== url.origin) ||
      request.headers.get('Sec-Fetch-Site') === 'cross-site') return json({ error: 'Open this test directly before entering a code.' }, 403);
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return json({ error: 'Use a JSON request.' }, 415);
}

async function readCodeBody(request) {
  if (Number(request.headers.get('Content-Length')) > 4096) throw new RangeError('Code is too long.');
  const reader = request.body?.getReader();
  if (!reader) return null;
  let length = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 4096) { await reader.cancel(); throw new RangeError('Code is too long.'); }
    chunks.push(value);
  }
  return new Response(new Blob(chunks)).json();
}

function aliasRequest(path, body) {
  return new Request('https://ielts-code-aliases.internal/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
}

const unavailable = () => json({ error: 'The code service is temporarily unavailable.' }, 503, { 'Retry-After': '60' });

const codeRateKey = (request, action) => action + ':' + (request.headers.get('CF-Connecting-IP') || 'unknown');

async function issueAlias(request, env) {
  // The standalone, locally opened generator has an opaque Origin. This is
  // only browser compatibility, not authentication: its signed purpose is.
  if (request.headers.get('Origin') !== 'null') return json({ error: 'Open the local IELTS code generator.' }, 403);
  const cors = { 'Access-Control-Allow-Origin': 'null', Vary: 'Origin' };
  const reply = (body, status = 200, extra = {}) => json(body, status, { ...cors, ...extra });
  if (request.method === 'OPTIONS') {
    const headers = (request.headers.get('Access-Control-Request-Headers') || '').split(',')
      .map(name => name.trim().toLowerCase()).filter(Boolean);
    if (request.headers.get('Access-Control-Request-Method') !== 'POST' || headers.some(name => name !== 'content-type'))
      return reply({ error: 'Only JSON POST is allowed.' }, 403);
    return new Response(null, { status: 204, headers: {
      ...privateHeaders, ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers'
    } });
  }
  if (request.method !== 'POST') return reply({ error: 'Use POST.' }, 405, { Allow: 'POST, OPTIONS' });
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return reply({ error: 'Use a JSON request.' }, 415);
  const failed = () => reply({ error: 'The code service is temporarily unavailable.' }, 503, { 'Retry-After': '60' });
  try {
    const rate = await env.IELTS_CODE_RATE.limit({ key: codeRateKey(request, 'issue') });
    if (!rate.success) return reply({ error: 'Too many code requests. Try again in a minute.' }, 429, { 'Retry-After': '60' });
    let data;
    try { data = await readCodeBody(request); } catch { return reply({ error: 'Supply a valid signed issuance proof.' }, 400); }
    const token = typeof data?.token === 'string' ? data.token.trim() : '';
    const claims = await verify(token);
    if (claims?.purpose !== issuePurpose) return reply({ error: 'The issuance proof is invalid or has expired.' }, 403);
    const stored = await aliasService(env).fetch(aliasRequest('issue', { token, expires: claims.exp }));
    if (!stored.ok) return failed();
    const { code } = await stored.json();
    if (!normalizeCode(code)) return failed();
    return reply({ code, expires: claims.exp, scope: claims.scope });
  } catch { return failed(); }
}

async function access(request, url, env) {
  const denied = inputGuard(request, url);
  if (denied) return denied;
  let data;
  try { data = await readCodeBody(request); }
  catch (e) { return json({ error: e instanceof RangeError ? 'Code is too long.' : 'Enter your code.' }, 400); }
  if (!modes.includes(data?.mode) || typeof data.code !== 'string') return json({ error: 'Choose a test and enter your code.' }, 400);
  let token = data.code.trim();
  const alias = normalizeCode(token);
  if (alias) {
    try {
      const rate = await env.IELTS_CODE_RATE.limit({ key: codeRateKey(request, 'redeem') });
      if (!rate.success) return json({ error: 'Too many code attempts. Try again in a minute.' }, 429, { 'Retry-After': '60' });
      const stored = await aliasService(env).fetch(aliasRequest('resolve', { code: alias }));
      if (stored.status === 404) token = '';
      else if (stored.ok) ({ token } = await stored.json());
      else return unavailable();
    } catch { return unavailable(); }
  }
  const claims = await verify(token);
  if (!claims || (!alias && claims.purpose === issuePurpose)) return json({ error: 'This code is invalid or has expired. Check the code or ask Ronnie for a new one.' }, 403);
  if (!canUse(claims, data.mode)) return json({ error: 'This code is for a different test. Use the code for the test you selected.' }, 403);
  const headers = new Headers(privateHeaders);
  const maxAge = claims.exp - Math.floor(Date.now() / 1000);
  for (const mode of modes.filter(mode => canUse(claims, mode))) {
    headers.append('Set-Cookie', cookieFor(mode) + '=' + token + '; HttpOnly; Secure; SameSite=Strict; Path=' + tests + '; Max-Age=' + maxAge);
  }
  return Response.json({ mode: data.mode, expires: claims.exp }, { headers });
}

function fileFor(path, url) {
  if (path === 'api/bank') {
    const mode = url.searchParams.get('mode');
    if (!modes.includes(mode)) return null;
    return { name: mode + '-bank.bin', key: mode, modes: [mode], type: 'application/json; charset=utf-8' };
  }
  if (path === 'assets/sample.mp3') return { name: 'sample.bin', key: 'full', modes: ['full'], type: 'audio/mpeg' };
  const audio = /^assets\/(audio|examiner)\/(easy|medium|difficult)-(\d{1,2})\.mp3$/.exec(path);
  if (!audio) return null;
  const [, folder, level, index] = audio;
  const part = Number(index);
  if (String(part) !== index || (folder === 'audio' ? part < 1 || part > 4 : part > 13)) return null;
  const shared = folder === 'audio' && part === 1;
  return { name: folder + '/' + level + '-' + index + '.bin', key: shared ? 'quick30' : 'full',
    modes: shared ? ['quick30', 'full'] : ['full'], type: 'audio/mpeg' };
}

function audioRange(header, size) {
  const parts = /^bytes=(\d*)-(\d*)$/i.exec(header);
  if (!parts || (!parts[1] && !parts[2])) return null;
  const start = parts[1] ? Number(parts[1]) : Math.max(0, size - Number(parts[2]));
  const end = parts[1] && parts[2] ? Math.min(Number(parts[2]), size - 1) : size - 1;
  return start <= end && start < size ? [start, end] : null;
}

async function serveRestricted(request, url, file, assets) {
  if (!['HEAD','GET'].includes(request.method)) return json({ error: 'Use GET.' }, 405, { Allow: 'GET, HEAD' });
  const claims = await authorized(request, file.modes);
  if (!claims) return json({ error: 'Enter a valid access code for this test.' }, 403);
  // Do not pass the browser's cookies, Range or conditional headers to the encrypted source.
  const ciphertext = await assets.fetch(new Request(new URL(tests + 'sealed/' + file.name, url)));
  if (!ciphertext.ok) return json({ error: 'The test material is temporarily unavailable.' }, 503);
  let bytes;
  try {
    const encrypted = new Uint8Array(await ciphertext.arrayBuffer());
    const key = await crypto.subtle.importKey('raw', decode(claims.keys[file.key]), 'AES-GCM', false, ['decrypt']);
    bytes = new Uint8Array(await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: encrypted.subarray(0, 12), additionalData: utf8.encode(file.name) },
      key, encrypted.subarray(12)));
  } catch { return json({ error: 'The test material could not be opened. Ask Ronnie to check your code.' }, 503); }
  const headers = new Headers(privateHeaders);
  headers.set('Content-Type', file.type);
  let status = 200;
  if (file.type === 'audio/mpeg') {
    headers.set('Accept-Ranges', 'bytes');
    const header = request.headers.get('Range');
    if (header && request.method === 'GET') {
      const range = audioRange(header, bytes.length);
      if (!range) {
        headers.set('Content-Range', 'bytes */' + bytes.length);
        return new Response(null, { status: 416, headers });
      }
      const [start, end] = range;
      headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + bytes.length);
      bytes = bytes.subarray(start, end + 1);
      status = 206;
    }
  }
  headers.set('Content-Length', String(bytes.length));
  return new Response(request.method === 'HEAD' ? null : bytes, { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(tests)) return env.ASSETS.fetch(request);
    const path = url.pathname.slice(tests.length);
    if (path === 'api/writing') return assessWriting(request, env);
    if (path === 'api/access') return access(request, url, env);
    if (path === 'api/access/issue') return issueAlias(request, env);
    const file = fileFor(path, url);
    if (file) return serveRestricted(request, url, file, env.ASSETS);
    if (path === 'api/bank') return json({ error: 'Choose a supported test.' }, 400);
    if (['sealed/', 'api/', 'assets/audio/', 'assets/examiner/'].some(prefix => path.startsWith(prefix))) {
      return json({ error: 'Resource not found.' }, 404);
    }
    return env.ASSETS.fetch(request);
  }
};
