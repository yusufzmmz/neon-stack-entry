// NEON STACK entry for make.fun's "The agent builds a game from one prompt" bounty
// (program/v1, Node 22, standard library only).
//
// The entry is the video post on X: an AI agent builds the NEON STACK browser game
// (neon-stack.html, one self-contained file) from a single prompt, and the post's
// address is handed in through POST.json at this repository's root. This program's
// only job is to copy POST.json from the repository to /output, where the gate
// reads it. Nothing this program writes about the post is scored: the house reads
// the post itself from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
