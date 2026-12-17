// Just One More Dependency — one-line entry (Node 22, standard library only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I only wanted to format a timestamp, and now our production build fails unless a teenager in Finland renews his domain.';

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters.
const MAX_CHARS = 200;
const text = line.replace(/\s+$/, '') + '\n';
if (line.trim().length === 0 || [...line].length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${[...line].length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(line);
