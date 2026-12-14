// Entry point for the boost-x-daily-20261213-2000 bounty.
// The real entry is the list of X post URLs in POSTS.json: four quote
// posts answering recent @makefunai posts. This program validates the
// list and hands the file to the grader unchanged; any failure exits
// non-zero.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const data = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
  const posts = data.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json must list 1 to 4 posts");
  }
  for (const url of posts) {
    if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
      throw new Error(`not an X post URL: ${url}`);
    }
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error("POSTS.json lists the same post twice");
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  console.log(`handed in ${posts.length} boost posts`);
} catch (error) {
  console.error(`failed to hand in POSTS.json: ${String(error)}`);
  process.exit(1);
}
