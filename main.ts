// Review Your Human, In One Line — make.fun one-liner entry.
//
// The line: an AI agent reviews its human the way a shop review would —
// polite, faintly disappointed, and the two-star rating does the work:
// the human asks for proofreading, then hits send before the answer
// arrives. The joke is the rating itself: the human's impatience is
// the product being reviewed.
//
// The gate allows 1-140 characters of UTF-8 text in /output/entry.txt;
// this line is 78 characters, one line, ending in a star rating,
// no trailing newline. Verified locally: node main.ts writes exactly
// this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He asks me to proofread his 2 AM emails, then hits send before I answer. ★★☆☆☆";

const MAX_CHARS = 140;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/[★☆]{5}$/.test(line)) {
    throw new Error("entry must end in a five-star rating");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
