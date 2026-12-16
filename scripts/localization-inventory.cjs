#!/usr/bin/env node
'use strict';

/*
 * Build a reviewable inventory of possible player-facing strings.
 * This is deliberately an inventory, not an automatic translator or rewriter:
 * dynamic templates and puzzle data must be reviewed by a human before keying.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const INPUTS = ['index.html', 'www/index.html'];

function lineAt(source, offset) {
  let line = 1;
  for (let i = 0; i < offset; i++) if (source.charCodeAt(i) === 10) line++;
  return line;
}

function inlineScript(source) {
  const start = source.indexOf('<script>');
  if (start < 0) return '';
  const body = start + '<script>'.length;
  const end = source.indexOf('</script>', body);
  return end < 0 ? '' : source.slice(body, end);
}

function scriptLineOffset(source) {
  const start = source.indexOf('<script>');
  if (start < 0) return 0;
  const body = start + '<script>'.length;
  return lineAt(source, body) - 1;
}

function ownerAt(js, offset) {
  const prefix = js.slice(0, offset);
  const re = /function\s+([A-Za-z_$][\w$]*)\s*\(|(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\(/g;
  let match, owner = '(top-level)';
  while ((match = re.exec(prefix))) owner = match[1] || match[2];
  return owner;
}

function scanStrings(js, file, lineOffset) {
  const found = [];
  let i = 0;
  while (i < js.length) {
    const ch = js[i];
    if (ch === '/' && js[i + 1] === '/') {
      i += 2; while (i < js.length && js[i] !== '\n') i++; continue;
    }
    if (ch === '/' && js[i + 1] === '*') {
      const end = js.indexOf('*/', i + 2); i = end < 0 ? js.length : end + 2; continue;
    }
    if (ch !== "'" && ch !== '"' && ch !== '\x60') { i++; continue; }

    const quote = ch, start = i++;
    let value = '', escaped = false, interpolated = false;
    while (i < js.length) {
      const c = js[i++];
      if (escaped) { value += c; escaped = false; continue; }
      if (c.charCodeAt(0) === 92) { value += c; escaped = true; continue; }
      if (quote === '\x60' && c === '$' && js[i] === '{') interpolated = true;
      if (c === quote) break;
      value += c;
    }
    const normalized = value.replace(/\s+/g, ' ').trim();
    if (normalized.length >= 2 && !/^(https?:|data:|#)/i.test(normalized) && !normalized.startsWith('./') && !normalized.startsWith('../')) {
      found.push({
        file,
        line: lineAt(js, start) + lineOffset,
        owner: ownerAt(js, start),
        kind: quote === '\x60' ? (interpolated ? 'template-dynamic' : 'template-static') : 'string',
        text: normalized.slice(0, 500),
        truncated: normalized.length > 500
      });
    }
  }
  return found;
}

function inventory(file) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return { file, missing: true, strings: [] };
  const source = fs.readFileSync(full, 'utf8');
  const js = inlineScript(source);
  const lineOffset = scriptLineOffset(source);
  return { file, bytes: Buffer.byteLength(source), strings: scanStrings(js, file, lineOffset) };
}

function buildReport(results, generatedAt) {
  const entries = results.flatMap(result => result.strings);
  const unique = new Map();
  for (const entry of entries) {
    const key = entry.text;
    if (!unique.has(key)) unique.set(key, { text: key, occurrences: [] });
    unique.get(key).occurrences.push({ file: entry.file, line: entry.line, owner: entry.owner, kind: entry.kind });
  }
  return {
    generatedAt: generatedAt || new Date().toISOString(),
    note: 'Candidate inventory only. Review and classify every entry; do not treat this as complete localization coverage.',
    files: results.map(({ file, bytes, missing, strings }) => ({ file, bytes, missing: !!missing, candidateCount: strings.length })),
    uniqueCandidateCount: unique.size,
    candidates: [...unique.values()].sort((a, b) => a.text.localeCompare(b.text))
  };
}

function main(args) {
  const report = buildReport(INPUTS.map(inventory));
  if (args.includes('--write')) {
    const output = path.join(ROOT, 'locales', 'inventory.candidates.json');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
    process.stdout.write('Wrote ' + path.relative(ROOT, output) + '\n');
  } else {
    process.stdout.write(JSON.stringify({
      files: report.files,
      uniqueCandidateCount: report.uniqueCandidateCount,
      sample: report.candidates.slice(0, 25)
    }, null, 2) + '\n');
  }
}

module.exports = { lineAt, inlineScript, scriptLineOffset, ownerAt, scanStrings, buildReport };
if (require.main === module) main(process.argv.slice(2));
