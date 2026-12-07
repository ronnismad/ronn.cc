import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { updateGenerator } from './update-ielts-generator.mjs';

const fixture = `<!doctype html>
<meta http-equiv="Content-Security-Policy" content="connect-src 'none';">
<p>Create a pass offline for a learner taking one of Ronnie’s longer practice tests. The 15-minute test is free.</p>
<script>
async function generate() {
        const claims = encodeJson({iss:issuer,scope,iat:now,exp,jti,keys});
        const token = payload + '.' + base64url(new Uint8Array(signed));
        output.value = token;
        invitation = "Your access code: " + token + " Thanks!";
}
</script>`;

test('updater signs only the intended purpose and uses the short reply in both outputs', () => {
  const updated = updateGenerator(fixture);
  assert.match(updated, /keys,purpose:'ielts-short-code'/);
  assert.match(updated, /output.value = shortCode;/);
  assert.match(updated, /invitation = .* \+ shortCode \+/);
  assert.match(updated, /credentials:'omit'/);
  assert.match(updated, /connect-src https:\/\/ronn\.cc\/english\/tests\/api\/access\/issue;/);
  assert.match(updated, /JSON.stringify\(\{token\}\)/);
  assert.doesNotMatch(updated, /Create a pass offline/);
  assert.doesNotThrow(() => new vm.Script(updated.split('<script>')[1].split('</script>')[0]));
});

test('updater refuses already patched, incomplete, or ambiguous input', () => {
  assert.throws(() => updateGenerator(updateGenerator(fixture)), /already updated/);
  assert.throws(() => updateGenerator(fixture.replace('output.value = token;', '')), /does not match/);
  assert.throws(() => updateGenerator(fixture + 'output.value = token;'), /does not match/);
});
