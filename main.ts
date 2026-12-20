// Entry for the Fastest CSV Dedupe Sprint in Node bounty.
// Running this program writes the judged main.mjs program text to
// /output/entry.txt (the gate allows 1 to 1000 characters).
// v3: one indexOf scan; output built as a rope string instead of
// an array plus join. Judged text 868 chars (v2 was 891);
// fuzz-matched to a reference, faster in cold subprocess timing.

import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// One indexOf scan (no lines array, no join): first wins;
// out += grows a V8 rope flattened once on write.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const csv = readFileSync('/input/' + name, 'utf8');
let end = csv.length, i = 0;
if (csv.endsWith('\\n\\n')) end -= 2; else if (csv.endsWith('\\n')) end--;
let out = ''; const seen = new Set(); // header not seeded
while (csv && i <= end) {
  let nl = csv.indexOf('\\n', i); if (nl < 0 || nl > end) nl = end;
  const line = csv.slice(i, nl);
  if (i === 0) out += line + '\\n'; // header
  else {
    const size = seen.size; // grows only if new: one lookup
    seen.add(line);
    if (seen.size !== size) out += line + '\\n';
  }
  if (nl === end) break; i = nl + 1;
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
