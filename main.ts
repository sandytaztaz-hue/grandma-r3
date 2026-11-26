// grandma-r3 — "One Word From Grandma" (Round 3)
// The one word a grandma would text about AI: a loving, slightly
// menacing mash-up of grandma's verdict and the machine that is coming.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Terminitor";

// The bounty gate: exactly one word.
// Whitespace splitting keeps the check honest about the one-word rule.
const WORDS = ENTRY.trim().split(/\s+/);
if (WORDS.length !== 1) {
  throw new Error(`Entry must be exactly one word, got ${WORDS.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
