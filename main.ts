// main.ts — entry program for boost-x-daily-20261201-0600.
//
// What it does, nothing more: it reads POSTS.json from the repository root,
// checks that it names between one and four X status URLs, and copies the
// file byte-for-byte into the output directory. The house scores the posts
// themselves, not anything this program writes.
//
// Node 22, standard library only. Deterministic: no clock, no network, no
// randomness. Any failure is fatal: print why to stderr and exit non-zero.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository lives, and where the copy must land. The grader sets
// both; the defaults match the kit's documented local run.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A post address as X shows it:
//   https://x.com/<handle>/status/<digits>
//   https://twitter.com/<handle>/status/<digits>
// with www. or mobile. allowed in front of either host, /i/web/status/<id>
// also read, and a query string or fragment after the id ignored.
const STATUS_URL = new RegExp(
  "^https://" +
    "(?:www\\.|mobile\\.)?" +
    "(?:x\\.com|twitter\\.com)" +
    "/" +
    "(?:[A-Za-z0-9_]+/status/[0-9]+|i/web/status/[0-9]+)" +
    "(?:[?#].*)?$",
);

// How many posts an entry may name: at least one, at most four.
const MIN_POSTS = 1;
const MAX_POSTS = 4;

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

// The list, as written in POSTS.json. Every entry must be a string and a
// well-formed X status URL; anything else is a broken entry file.
function checkPosts(value: unknown): string[] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    fail("POSTS.json must hold an object with a \"posts\" list");
  }
  const posts = (value as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail("POSTS.json must hold a \"posts\" list");
  }
  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    fail(`expected ${MIN_POSTS} to ${MAX_POSTS} posts, found ${posts.length}`);
  }
  for (const entry of posts) {
    if (typeof entry !== "string" || !STATUS_URL.test(entry)) {
      fail(`not an X status URL: ${String(entry)}`);
    }
  }
  return posts as string[];
}

// The copy itself. The bytes written out are the bytes read in: no
// re-encoding, no reformatting, so the two runs the grader does agree
// exactly. Validation happens first, so a bad list never produces output.
function main(): void {
  const sourcePath = join(BOT_DIR, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  checkPosts(parsed);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw!);
}

main();
