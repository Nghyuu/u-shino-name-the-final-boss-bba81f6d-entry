import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The final boss's name: two words, spoken as one title.
// Cinder — what is left after the fire. Maw — what swallows the rest.
const BOSS_NAME = "Cinder Maw";

// Check the name against the gate before anything is written:
// UTF-8 text, 1 to 60 characters, not only whitespace, one to three words.
function checkName(name: string): void {
  const length = [...name].length;
  if (length < 1 || length > 60) {
    throw new Error(`boss name is ${length} characters, outside 1-60`);
  }
  if (name.trim().length === 0) {
    throw new Error("boss name is only whitespace");
  }
  const words = name.trim().split(/\s+/).length;
  if (words < 1 || words > 3) {
    throw new Error(`boss name has ${words} words, outside 1-3`);
  }
}

checkName(BOSS_NAME);

// Resolve paths from this file's own location, never from the
// process working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error(
    `MAKEFUN_OUTPUT_DIR is not set (running from ${scriptDir})`,
  );
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, BOSS_NAME, "utf8");

// Only the output file gets a mode change, and a failure to chmod
// must never fail the run, so it is wrapped.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // Leave the file as written.
}
