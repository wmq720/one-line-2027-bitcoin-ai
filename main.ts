// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By December 2027, AI agents will sign more Bitcoin transactions than humans — nearly all of them for amounts too small for any human to bother moving.";

// The gate accepts 1 to 200 characters of UTF-8 text, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry line is ${chars} characters, outside 1..200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
