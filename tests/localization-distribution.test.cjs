'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

// The standalone and Capacitor payloads must ship the same locale runtime/data.
for (const name of ['localization.js', 'story-locales.js']) {
  assert.equal(read(name), read('www/' + name), name + ' must match the Capacitor copy');
}

// Compile every inline game script in both distributions. This catches syntax
// regressions in either source without executing game state or puzzle logic.
for (const file of ['index.html', 'www/index.html']) {
  const html = read(file);
  const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
  assert.ok(scripts.length > 0, file + ' must contain an inline game script');
  scripts.forEach((match, index) => {
    new vm.Script(match[1], { filename: file + '#script-' + (index + 1) });
  });
}

// French and Spanish are intentionally not exposed until the full game,
// language-dependent puzzles, and device QA have passed.
for (const file of ['localization.js', 'www/localization.js']) {
  const source = read(file);
  assert.match(source, /fr:\\s*\\{[^}]*status:\\s*'incomplete'/s, file + ' must keep French disabled');
  assert.match(source, /es:\\s*\\{[^}]*status:\\s*'incomplete'/s, file + ' must keep Spanish disabled');
}

console.log('Localization distribution parity and inline-script syntax checks passed.');
