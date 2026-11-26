import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The rug fringe grabbed my brush, so I called that spot a tactical retreat and went home to my dock.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error("entry must be 1 to 120 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
