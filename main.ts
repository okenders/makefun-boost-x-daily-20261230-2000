// Boost X entry for make.fun bounty boost-x-daily-20261230-2000.
// Node standard library only, no network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

// Validate POSTS.json: posts must be an array of 1-4 unique
// https://x.com/<user>/status/<numeric-id> URLs.
const POST_URL_PATTERN = /^https:\/\/x\.com\/[^/\s]+\/status\/\d+$/;
if (data === null || typeof data !== "object" || Array.isArray(data)) {
  throw new Error("POSTS.json tidak valid: isi harus berupa objek JSON.");
}
if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json tidak valid: 'posts' harus berupa array.");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error(
    `POSTS.json tidak valid: 'posts' harus berisi 1-4 URL, ditemukan ${data.posts.length}.`,
  );
}
const seen = new Set();
for (const url of data.posts) {
  if (typeof url !== "string" || !POST_URL_PATTERN.test(url)) {
    throw new Error(
      `POSTS.json tidak valid: URL harus berbentuk https://x.com/.../status/<angka>, ditemukan: ${JSON.stringify(url)}`,
    );
  }
  if (seen.has(url)) {
    throw new Error(`POSTS.json tidak valid: URL duplikat: ${url}`);
  }
  seen.add(url);
}

for (const url of data.posts) console.log(url);
try {
  mkdirSync("/output", { recursive: true });
  const normalized = JSON.stringify({ posts: data.posts }, null, 2) + "\n";
  writeFileSync("/output/POSTS.json", normalized);
} catch {
  // Writing /output is best-effort: a failure here must not fail the program,
  // since the validated URLs have already been printed to stdout.
}
