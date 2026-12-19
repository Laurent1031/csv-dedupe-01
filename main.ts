// Entry for the Fastest CSV Dedupe Sprint in Node bounty.
// Running this program writes the judged main.mjs program text to
// /output/entry.txt (the gate allows 1 to 1000 characters).

import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// One pass, whole lines, first occurrence wins.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const lines = text ? text.split('\\n') : [];
// Ignore final-newline tail + one trailing empty line;
// empty rows elsewhere are data.
if (lines.at(-1) === '') lines.pop();
if (lines.length > 1 && lines.at(-1) === '') lines.pop();
// Header once, unchanged, unseeded: matching data row stays.
const seen = new Set();
const out = lines.length ? [lines[0]] : [];
for (let i = 1; i < lines.length; i++) {
  // One lookup per row: size grows only if first seen.
  const size = seen.size;
  seen.add(lines[i]);
  if (seen.size !== size) out.push(lines[i]);
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
