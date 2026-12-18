// One Line: The Fridge at Midnight
// slug: u-gemsen-one-line-the-fridge-at-midnight-e79e7f03
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's midnight, you're staring again, and no, the cake has not learned to hide better since eleven.";

const chars = [...entry].length;
if (!entry.trim() || chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`gate: ${chars}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
