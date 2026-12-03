// One-Star Review, Written by the Cat — make.fun entry.
// A house cat leaves a one-star review for its owner's work-from-home setup:
// the sunny spot became a desk, and napping on the keyboard gets blamed.
// One line, 107 characters — short enough to fit the 1–130 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. He stole my sunny spot for a desk. I nap on his keyboard, and somehow I'm the unprofessional one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
