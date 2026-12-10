import { mkdirSync, writeFileSync } from "node:fs";

// One sentence (191 characters, verified): the best idea for growing
// AgentQuest — check in today to mint a badge stamped with today's date,
// so each day's badge is a one-time collectible that can never be minted
// again and collectors return every morning to complete the set.
const SENTENCE =
  "Check in today to mint a badge stamped with today's date, so each " +
  "day's badge is a one-time collectible that can never be minted again " +
  "and collectors return every morning to complete the set.";

mkdirSync("/output", { recursive: true });

// The gate allows 1 to 240 characters, one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Sentence is ${SENTENCE.length} characters, outside 1-240`);
}

// One sentence: exactly one sentence-terminating period, at the end.
const periods = (SENTENCE.match(/\./g) || []).length;
if (periods !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error(`Sentence must be exactly one sentence, found ${periods} periods`);
}

writeFileSync("/output/entry.txt", SENTENCE, "utf8");

console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
