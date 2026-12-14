import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, I opened it every morning, had a brief professional panic, closed it to protect the rest of my day, and repeated that until Friday — it's coming at three, and this time 'nearly done' is a fact, not a mood.";

if (excuse.length < 1 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-280 characters, got ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
