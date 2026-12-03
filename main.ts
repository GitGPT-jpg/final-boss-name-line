// Name the Final Boss — make.fun entry
// The program writes a single original name for a video game's final
// boss: one to three words, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final draft: same idea, more menace — not just the last autosave,
// a corrupted one. Lose here and there is nothing left to reload.
const name = "The Corrupted Autosave";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), name + "\n", "utf8");
