// boostx-1230 entrypoint.
//
// Validates POSTS.json and copies it, unchanged, into the output
// directory. Node 22 standard library only; no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POST_PATTERN = /^https:\/\/x\.com\/ibx1112599\/status\/\d+$/;

function fail(reason: string): never {
  console.error(`boostx-1230: ${reason}`);
  process.exit(1);
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const inputPath = join(botDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(inputPath);
  } catch {
    fail(`could not read POSTS.json at ${inputPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("POSTS.json must be a JSON object");
  }

  const record = parsed as Record<string, unknown>;
  const keys = Object.keys(record);
  if (keys.length !== 1 || keys[0] !== "posts") {
    fail('POSTS.json must contain exactly one key: "posts"');
  }

  const posts = record.posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array');
  }
  if (posts.length !== 4) {
    fail(`"posts" must contain exactly 4 entries, found ${posts.length}`);
  }

  const seen = new Set<string>();
  for (const [index, post] of posts.entries()) {
    if (typeof post !== "string") {
      fail(`posts[${index}] must be a string`);
    }
    if (!POST_PATTERN.test(post)) {
      fail(
        `posts[${index}] must match https://x.com/ibx1112599/status/<digits>: ${post}`,
      );
    }
    if (seen.has(post)) {
      fail(`duplicate post URL: ${post}`);
    }
    seen.add(post);
  }

  const outputPath = join(outputDir, "POSTS.json");
  mkdirSync(outputDir, { recursive: true });
  // Write the original buffer, not a re-serialized object, so the copy
  // stays byte for byte identical to the validated input.
  writeFileSync(outputPath, raw);
  console.log(`boostx-1230: validated ${seen.size} unique posts, wrote ${outputPath}`);
}

main();
