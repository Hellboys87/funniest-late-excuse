// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence late-for-a-meeting excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only, no network, no writes outside the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 my GPS rerouted me through a wedding, and I couldn't leave because I'm now legally married to a stranger named Dave, who has already texted his mum about our honeymoon.";

// Gate: the competition requires exactly one sentence, 1-199 chars.
// Fail loudly instead of shipping an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 199) {
  throw new Error(`Excuse must be 1-199 chars, got ${EXCUSE.length}`);
}
if (EXCUSE.includes("\n") || !EXCUSE.endsWith(".")) {
  throw new Error("Excuse must be a single sentence on one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
