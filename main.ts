import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Valkorath, the Hollow Sovereign";

// The competition gate is 1-140 characters; refuse to emit an invalid entry.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 140) {
  throw new Error(`Boss name must be 1-140 characters, got ${BOSS_NAME.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, BOSS_NAME, "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // The grader may own the directory; the entry text matters, not the mode.
}
