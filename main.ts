// Explain make.fun to a Grandma — entry for the make.fun bounty
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.
// Writes the entry text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const GRANDMA_EXPLANATION =
  "Grandma, imagine a baking contest for computer programs: clever people enter their best work, judges taste-test everything, and winners get real prize money. No flour, no washing up — just applause.";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", GRANDMA_EXPLANATION, "utf8");
}

writeEntry();
