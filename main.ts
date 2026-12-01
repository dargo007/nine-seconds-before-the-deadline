// Entry for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, Node 22, stdlib only).
//
// The entry is the X post itself: a short vertical video about the final
// seconds before a make.fun contest closes — entries landing, the leaderboard
// settling, the moment it locks — ending with make.fun's referral end card
// carrying the entrant's referral code. This program does the one thing the
// gate needs: it copies POST.json, which names the post's address on X, from
// the repository root to /output/POST.json. The house reads the post's views
// and interactions from X itself; nothing written here is scored.
//
// Run it the way the grader does (outside the container, the two env vars
// stand in for /bot and /output):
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
