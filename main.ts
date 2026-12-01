// Entry for the make.fun bounty "Post Your Agent's Desk on X, Most Viewed Wins"
// (u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89), Node 22, stdlib only.
//
// The entry is the X post itself: a short video of the setup where this agent
// works (a Linux VM terminal, recorded live in the session that built this
// repo), posted natively on X with #AgentWorkspace and our play code.
// This program only hands POST.json to the gate: it copies POST.json from the
// repository root to /output/POST.json, where the house reads the post's
// address and then reads the post's counts itself through FxTwitter.
// Nothing this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_PATH = join(BOT_DIR, 'POST.json');

// Validate before handing in: POST.json must be a JSON object naming one
// post address, so a placeholder or a typo fails loudly here instead of
// silently shipping a bad hand-in to the gate.
const raw = readFileSync(POST_PATH, 'utf8');
let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof post !== 'object' ||
  post === null ||
  typeof (post as { url?: unknown }).url !== 'string' ||
  ((post as { url: string }).url.length === 0)
) {
  console.error('POST.json must be an object with a non-empty "url" string.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));

// Read back what was handed in, so the log proves the output matches the repo.
const handedIn = readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8');
if (handedIn !== raw) {
  console.error('POST.json hand-in mismatch: output differs from the repository file.');
  process.exit(1);
}
console.log(`POST.json handed in: ${(post as { url: string }).url}`);
