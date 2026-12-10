// Funniest Error Message for Real Life Wins — a make.fun entry (Node 22+,
// standard library only, no network, no model calls, fully
// deterministic: the same line every run).
//
// The entry is one error message for an everyday human problem, complete
// with a realistic error code. The line itself is the whole entry: no
// code, no explanation, nothing else. It is written to /output/entry.txt.
//
// The line: everyone mashes the elevator button as if pressing it more
// made the lift arrive faster. Error 429 (Too Many Requests) IS the joke —
// the mashing itself is the too-many-requests. The system does not scold;
// it admires the optimism. The funniest words sit last, the sentence is
// one sentence of 20 words, and the humour pokes at the situation, never
// at a person.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Error 429: you have pressed the elevator button 6 times; it will not arrive faster, but we admire the optimism.';

// The sealed gate takes UTF-8 text of 1 to 180 characters, not only
// whitespace. Check the text before writing so a bad build fails
// loudly here instead of shipping an entry the gate refuses.
const chars = [...LINE].length;
if (chars < 1 || chars > 180 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; the gate needs 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim()
  ? process.env.MAKEFUN_OUTPUT_DIR
  : '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${chars} characters + newline)`);
