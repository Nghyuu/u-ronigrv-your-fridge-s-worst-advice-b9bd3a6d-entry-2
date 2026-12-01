// Your Fridge's Worst Advice — entry 2.
// Writes one line of terrible fridge advice to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node standard library only; no network, no secrets, no external files.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The fridge speaks: its worst advice about an expired yogurt.
const LINE =
  "That yogurt expired Tuesday, but expiry dates are just the manufacturer's opinion \u2014 eat it and prove them wrong.";

// Resolve paths relative to this file, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The output file's mode is best-effort; the content is what matters.
}
