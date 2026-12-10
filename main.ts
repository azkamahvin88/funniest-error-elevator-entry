// funniest-error-elevator-entry — main.ts
// Writes the winning one-liner for "Funniest Error Message for Real Life Wins"
// to <output>/entry.txt. The entry: Error 429, elevator edition.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Error 429: you have pressed the elevator button 6 times; it will not arrive faster, but we admire the optimism.";

// The gate: one line, UTF-8, 1-180 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || !ENTRY.trim()) {
  throw new Error(`Entry must be 1-180 chars, got ${ENTRY.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length} chars + newline to ${target}`);
