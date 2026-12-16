'use strict';
const assert = require('node:assert/strict');
const { scanStrings, buildReport, inlineScript, lineAt, scriptLineOffset } = require('./localization-inventory.cjs');

const source = [
  'function menu() {',
  '  const title = "WELCOME";',
  '  // "COMMENT MUST NOT APPEAR"',
  '  const detail = \`Hello \${name}\`;',
  '  const path = "./assets/icon.svg";',
  '  const url = "https://example.com";',
  '  const plain = \`STATIC SCENE\`;',
  '}'
].join('\n');

const found = scanStrings(source, 'fixture.html', 10);
assert.equal(found.some(x => x.text.includes('COMMENT MUST NOT APPEAR')), false);
assert.equal(found.some(x => x.text === './assets/icon.svg'), false);
assert.equal(found.some(x => x.text === 'https://example.com'), false);
assert.equal(found.find(x => x.text === 'WELCOME').owner, 'menu');
assert.equal(found.find(x => x.text === 'Hello \${name}').kind, 'template-dynamic');
assert.equal(found.find(x => x.text === 'STATIC SCENE').kind, 'template-static');
assert.equal(found.find(x => x.text === 'WELCOME').line, 12);

const report = buildReport([
  { file: 'a', bytes: 10, strings: [{ text: 'CONTINUE', file: 'a', line: 2, owner: 'menu', kind: 'string' }] },
  { file: 'b', bytes: 12, strings: [{ text: 'CONTINUE', file: 'b', line: 4, owner: 'settings', kind: 'string' }] }
], 'fixed-date');
assert.equal(report.uniqueCandidateCount, 1);
assert.equal(report.candidates[0].occurrences.length, 2);
assert.equal(report.generatedAt, 'fixed-date');

assert.equal(inlineScript('<script>ignored</script><script>const a=1</script>'), 'ignored');
assert.equal(lineAt('a\nb\nc', 2), 2);
assert.equal(scriptLineOffset('<script>const title = "SAME LINE";</script>'), 0);
assert.equal(scriptLineOffset('first line\n<script>\nconst title = "NEXT LINE";\n</script>'), 1);
process.stdout.write('Localization inventory tests passed.\n');
