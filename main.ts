// Entry for the Fastest CSV Dedupe Sprint in Node bounty.
// Running this program writes the judged main.mjs program text to
// /output/entry.txt (the gate allows 1 to 1000 characters).
// v2: one indexOf scan instead of split into a lines array.
// Judged text 891 chars (v1 was 941); fuzz-matched to a reference
// on 5015 cases and faster in cold subprocess timing.

import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// One indexOf scan (no lines array), first occurrence wins.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
// Ignore one trailing empty line.
let end = text.length, pos = 0;
if (text.endsWith('\\n\\n')) end -= 2;
else if (text.endsWith('\\n')) end--;
const seen = new Set(), out = []; // header never seeded
while (text && pos <= end) {
  let nl = text.indexOf('\\n', pos);
  if (nl < 0 || nl > end) nl = end;
  const line = text.slice(pos, nl);
  if (pos === 0) out.push(line); // header
  else {
    const size = seen.size; // grows only if new
    seen.add(line);
    if (seen.size !== size) out.push(line);
  }
  if (nl === end) break;
  pos = nl + 1;
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
