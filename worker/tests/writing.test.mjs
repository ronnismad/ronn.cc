// Run with Node 22.13+ using node --test worker/tests/writing.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { assessWriting } from '../writing.mjs';
import { WritingBudget } from '../writing-budget.mjs';
import { tests } from '../../public/english/tests/proficiency/content.js';

const origin = 'https://ronn.cc';
const mini = { test: '15', answers: { 'mini-message': 'Hi Kim. Can we meet at the park on Sunday? I can come at ten.' } };
const extended = { test: '60', answers: { 'long-message': 'Meet by the side entrance at four.', 'long-proposal': 'Let us reserve one evening for a quiet study group and use the other for conversations.' } };
const example = { level: 'A2', feedback: 'Your reader can find the time and place.', nextStep: 'Explain why the new day works for you.', evidence: 'Can we meet at the park on Sunday?' };

function modelFields(result, excerpts) {
  if (typeof result === 'string') {
    try { return JSON.stringify(modelFields(JSON.parse(result), excerpts)); } catch { return result; }
  }
  const { evidence, ...rest } = result;
  const evidenceId = evidence ? Object.keys(excerpts).find(key => excerpts[key] === evidence) || 'INVALID' : 'none';
  return { taskFit: 'on_task', languageControl: result.level, organisation: result.level, evidenceId, ...rest };
}

function exam(submission, result = example, options = {}) {
  const prompts = [], reservations = [];
  const request = new Request(origin + '/english/tests/api/writing', {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', ...options.headers },
    body: JSON.stringify(submission)
  });
  const env = {
    WRITING_RATE: { limit: async () => ({ success: options.rate !== false }) },
    WRITING_BUDGET: {
      idFromName: () => 'one',
      get: () => ({ fetch: async url => {
        reservations.push(url);
        return new Response(null, { status: options.budgetStatus ?? 204 });
      } })
    },
    WRITING_AI: { run: async (_model, prompt) => { prompts.push(prompt); return { response: modelFields(result, JSON.parse(prompt.messages[1].content).excerpts) }; } }
  };
  return { response: assessWriting(request, env), prompts, reservations };
}

test('uses the published tasks and ceiling; returns grounded feedback for both tests', async () => {
  for (const [submission, assessment] of [[mini, example], [extended, { ...example, level: 'B2', evidence: 'Meet by the side entrance at four.' }]]) {
    const { response, prompts, reservations } = exam(submission, assessment);
    const result = await response;
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), assessment);
    const writing = tests[submission.test].sections.at(-1);
    for (const task of writing.tasks) assert.ok(prompts[0].messages[0].content.includes(task.prompt));
    assert.deepEqual(JSON.parse(prompts[0].messages[1].content).answers, submission.answers);
    assert.equal(prompts[0].response_format.json_schema.properties.level.enum[0], writing.ceiling);
    assert.match(reservations[0], /^https:\/\/internal\/reserve\?units=\d+$/);
    assert.match(result.headers.get('Cache-Control'), /no-store/);
  }
});

test('selects only authentic excerpts and bounds the table even for many sentences', async () => {
  const message = Array.from({ length: 80 }, (_, i) => 'I can come on day ' + i + '.').join(' ');
  const submission = { test: '15', answers: { 'mini-message': message } };
  const check = exam(submission, { ...example, evidenceId: 'E8' });
  const response = await check.response;
  assert.equal(response.status, 200);
  assert.equal((await response.json()).evidence, 'I can come on day 79.');
  const { excerpts } = JSON.parse(check.prompts[0].messages[1].content);
  assert.equal(Object.keys(excerpts).length, 8);
  for (const text of Object.values(excerpts)) assert.ok(message.includes(text));
});

test('withholds levels for incomplete writing, repetitions and exact prompt copies without spending credits', async () => {
  const prompt = tests['15'].sections.at(-1).tasks[0].prompt;
  for (const sample of ['', '?', 'fine fine fine', prompt]) {
    const check = exam({ test: '15', answers: { 'mini-message': sample } });
    assert.equal((await (await check.response).json()).level, null);
    assert.equal(check.reservations.length, 0);
  }
  const check = exam({ test: '60', answers: { 'long-message': 'Meet me at ten.' } });
  assert.equal((await (await check.response).json()).level, null);
  assert.equal(check.prompts.length, 0);
});

test('does not turn a fabricated quote, unknown band or broken model output into a judgement', async () => {
  for (const result of [ { ...example, level: 'C1' }, { ...example, evidence: 'missing phrase' }, { ...example, nextStep: '' }, 'invalid' ]) {
    assert.equal((await exam(mini, result).response).status, 503);
  }
  const insufficient = await exam(mini, { ...example, level: 'insufficient', evidence: '' }).response;
  assert.equal((await insufficient.json()).level, null);
  assert.equal((await (await exam(mini, JSON.stringify(example)).response).json()).level, 'A2');
});

test('task completion alone cannot award B1, and off-task text cannot earn a level', async () => {
  for (const [overrides, expected] of [
    [{ languageControl: 'A2', organisation: 'B1' }, 'A2'],
    [{ languageControl: 'B1', organisation: 'A2' }, 'A2'],
    [{ languageControl: 'B1', organisation: 'B1' }, 'B1'],
    [{ taskFit: 'insufficient' }, null], [{ languageControl: 'insufficient' }, null]
  ]) {
    const response = await exam(mini, { ...example, level: 'B1', ...overrides }).response;
    assert.equal((await response.json()).level, expected);
  }
});

test('rejects unrelated or oversize inputs; enforces same-origin JSON', async () => {
  const extra = { ...mini, name: 'Never sent to the model' };
  for (const [body, status, headers] of [
    [extra, 400], [{ ...mini, answers: { injected: 'Wrong task' } }, 400],
    [{ ...mini, answers: { 'mini-message': 'a'.repeat(7000) } }, 413],
    [{ ...mini, answers: { 'mini-message': 'a'.repeat(40000) } }, 413],
    [mini, 415, { 'Content-Type': 'text/plain' }], [mini, 403, { Origin: 'https://example.com' }]
  ]) {
    const check = exam(body, example, { headers });
    assert.equal((await check.response).status, status);
    assert.equal(check.reservations.length, 0);
  }
});

test('never invokes the model when a budget or rate check fails', async () => {
  for (const [options, status] of [[{ rate: false }, 429], [{ budgetStatus: 429 }, 429], [{ budgetStatus: 500 }, 503]]) {
    const check = exam(mini, example, options);
    const result = await check.response;
    assert.equal(result.status, status);
    assert.ok(Number(result.headers.get('Retry-After')) > 0);
    assert.equal(check.prompts.length, 0);
  }
});

test('a single global ledger persists across cold starts, resets at UTC midnight, and cannot over-reserve', async () => {
  const db = new DatabaseSync(':memory:');
  const ctx = { storage: { sql: { exec(query, ...args) {
    const rows = db.prepare(query).all(...args);
    return { toArray: () => rows };
  } } } };
  const request = units => new Request('https://internal/reserve?units=' + units);
  const first = new WritingBudget(ctx);
  assert.equal(first.fetch(request(7990)).status, 204);
  const second = new WritingBudget(ctx);
  const contenders = await Promise.all(Array.from({ length: 10 }, () => second.fetch(request(5))));
  assert.equal(contenders.filter(r => r.ok).length, 2);
  assert.equal(second.fetch(request(-999)).status, 400);
  db.exec("UPDATE allowance SET day = '2021-01-01'");
  assert.equal(second.fetch(request(8000)).status, 204);
  assert.equal(second.fetch(request(1)).status, 429);
  const row = db.prepare('SELECT * FROM allowance').get();
  assert.deepEqual(Object.keys(row), ['id', 'day', 'units']);
  db.close();
});
