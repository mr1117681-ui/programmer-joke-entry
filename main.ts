// The One-Liner Room: Funniest Programmer Joke
// Writes a single line of programmer comedy to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I renamed the bug 'legacy feature' in standup and got promoted before lunch.";
// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace. This line is 76 characters, written with no trailing newline.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
