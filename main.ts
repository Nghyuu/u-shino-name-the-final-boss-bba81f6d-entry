// Final-boss name entry for "Name the Final Boss".
//
// The program writes a single short boss name to
// $MAKEFUN_OUTPUT_DIR/entry.txt — plain UTF-8, no trailing newline.
// The name is a fixed constant, so every run produces identical bytes.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this module's location, never from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const BOSS_NAME = "Veska, the Unwritten End";

// The gate wants 1-250 characters of non-whitespace text.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 250 || !BOSS_NAME.trim()) {
  throw new Error("boss name is outside the 1-250 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, BOSS_NAME, "utf8");

try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the file is already written.
}
