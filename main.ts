// One Line: The Fridge at Midnight — make.fun entry (Node 22, standard library only).
// Writes the one-sentence entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, or /output in the grader) and prints it.
// The line is 157 characters: one sentence, under the 280-character cap.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Standing in my socks at midnight, I got caught by the fridge light like an " +
  "interrogation lamp, whispering 'just looking' to the hummus I was already holding.";

if (line.length > 280) throw new Error(`line too long: ${line.length} chars`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
