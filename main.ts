// Sell Sunscreen to a Vampire — make.fun entry (program/v1, node22).
// Writes a single line (<=199 chars) selling sunscreen to a vampire to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: the sealed scorer requires /output/entry.txt to hold UTF-8 text of
// 1 to 199 characters, not only whitespace. This line is 175 chars.
const LINE =
  "My daughter's getting married at noon and I'm walking her down the aisle — sell me the sunscreen that lets a vampire cry at his own kid's wedding without bursting into flames.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} chars, over the 199-char gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
