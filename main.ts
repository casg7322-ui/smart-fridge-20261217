import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The message the smart fridge drops in the family group chat after the
// fourth 2 AM opening: he scraped the empty cookie-dough tub again, so
// the fridge helpfully auto-orders more — with a gift note that gives
// the whole game away.
const line =
  "Fourth opening at 2 AM: he scraped the empty cookie-dough tub again, so I've auto-ordered two more for breakfast — gift note: 'For a friend.'";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
