import { readFile, writeFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const marker = "purpose:'ielts-short-code'";
const originalClaims = 'const claims = encodeJson({iss:issuer,scope,iat:now,exp,jti,keys});';
const tokenLine = "const token = payload + '.' + base64url(new Uint8Array(signed));";

function replaceOne(source, before, after) {
  const at = source.indexOf(before);
  if (at < 0 || source.indexOf(before, at + before.length) >= 0) {
    throw new Error('This generator version does not match the expected code. The original was not changed.');
  }
  return source.slice(0, at) + after + source.slice(at + before.length);
}

export function updateGenerator(source) {
  if (source.includes(marker)) throw new Error('This generator is already updated.');
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const originalCopy = "Create a pass offline for a learner taking one of Ronnie’s longer practice tests. The 15-minute test is free.";
  const intro = source.includes(originalCopy) ? originalCopy : originalCopy.replace('’', "'");
  let updated = replaceOne(source, intro,
    "Generate a 10-character access code for a learner taking one of Ronnie’s longer practice tests. You need an internet connection. The 15-minute test is free.");
  updated = replaceOne(updated, "connect-src 'none';", 'connect-src https://ronn.cc/english/tests/api/access/issue;');
  updated = replaceOne(updated, originalClaims, originalClaims.replace(',keys}', ',keys,' + marker + '}'));
  updated = replaceOne(updated, tokenLine, [
    tokenLine,
    "        const codeStatus = document.querySelector('#generate-status');",
    "        codeStatus.textContent = 'Registering the 10-character code…';",
    "        let shortCode;",
    "        try {",
    "          const response = await fetch('https://ronn.cc/english/tests/api/access/issue', {",
    "            method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit',",
    "            cache:'no-store', redirect:'error', signal:AbortSignal.timeout(15000), body:JSON.stringify({token})",
    "          });",
    "          if (request !== revision) return;",
    "          if (!response.ok) throw new Error('Registration unavailable');",
    "          const result = await response.json();",
    "          if (!/^[2-9A-HJ-NP-Z]{10}$/.test(result?.code) || result.scope !== scope || result.expires !== exp) {",
    "            throw new Error('Invalid registration response');",
    "          }",
    "          shortCode = result.code;",
    "        } catch {",
    "          if (request !== revision) return;",
    "          codeStatus.textContent = 'Could not register a short code. Check your internet connection and try again.';",
    "          return;",
    "        }",
    "        if (request !== revision) return;",
    "        codeStatus.textContent = '';"
  ].join(eol));
  updated = replaceOne(updated, 'output.value = token;', 'output.value = shortCode;');
  updated = replaceOne(updated, '+ token +', '+ shortCode +');
  return updated;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const file = process.argv[2];
    if (process.argv.length !== 3 || !file || extname(file).toLowerCase() !== '.html') {
      throw new Error('Usage: node update-ielts-generator.mjs "Create IELTS access codes.html"');
    }
    const output = file.slice(0, -5) + ' - short codes.html';
    await writeFile(output, updateGenerator(await readFile(file, 'utf8')), { flag:'wx' });
    console.log('Created a separate generator: ' + output);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
