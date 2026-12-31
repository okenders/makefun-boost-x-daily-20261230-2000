// Boost X entry for make.fun bounty boost-x-daily-20261230-2000.
// Node standard library only, no network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
for (const url of data.posts) console.log(url);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/POSTS.json", raw);
} catch {}
