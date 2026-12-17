// Just One More Dependency — one-line entry (Node 22, standard library only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I'm only installing a 600MB distributed consensus library to send a 9 AM Slack ping because the last agent who kept it simple got replaced by a cron job.";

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
