// One Star for Monday — entry program.
//
// Writes a single line of plain text: a one-star review of Monday, written
// as though Monday were a restaurant. The line is a fixed constant, so the
// program is fully deterministic: no clock, no randomness, no network access
// and no reads of any file.
//
// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. The line below is 22 words / 107
// characters, on one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Monday seated me by the kitchen, forgot my order, and billed me for a weekend I never got to eat.";

// Self-check the gate before writing: a line that cannot pass the gate
// should fail loudly here instead of producing a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error("entry line fails the gate (must be 1-180 characters)");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
