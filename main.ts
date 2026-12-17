// "The Pillow's Alibi" — one line, spoken by the pillow, in its own
// defence, on the morning it allegedly made you late.
//
// The pillow does not deny being comfortable. It denies jurisdiction.
// "I held your head, not your schedule" draws the exact boundary of a
// pillow's job description, and then the punchline lands the real
// charge: you were not kept asleep, you were off somewhere dreaming
// about being early — enjoying the reputation of punctuality without
// doing any of the waking up. The pillow sounds soft, reasonable, and
// completely unbothered, which is precisely how it gets away with it
// every single morning.
//
// Gate rules enforced below: one line of English, 1-160 characters,
// no edge whitespace. Node standard library only, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The defence rests on two clauses: the boundary, then the betrayal.
const CLAUSES: readonly string[] = [
  "I held your head, not your schedule",
  "you chose to dream about being early instead of actually being early.",
];
const ENTRY = CLAUSES.join(" — ");

const MAX_LENGTH = 160;

function checkGate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    throw new Error(`gate: ${entry.length} characters, must be 1-${MAX_LENGTH}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate: entry must not have leading or trailing whitespace");
  }
}

for (const clause of CLAUSES) {
  if (clause.length === 0 || clause !== clause.trim()) {
    throw new Error(`clause is empty or padded: ${JSON.stringify(clause)}`);
  }
}
checkGate(ENTRY);

// Voice rules: the pillow speaks for itself, calmly, in the first
// person, and the whole defence turns on a single em dash — boundary
// on the left, betrayal on the right. Shouting would ruin it; a
// pillow that has just won does not need to raise its voice. Both
// anchor phrases must survive any future edit, because without the
// schedule line there is no alibi, and without the dream there is
// no punchline.
function checkVoice(entry: string): void {
  if (!entry.startsWith("I ")) {
    throw new Error("voice: the pillow must speak in the first person");
  }
  if (entry.split(" — ").length !== 2) {
    throw new Error("voice: exactly one em dash turn, boundary then betrayal");
  }
  if (entry.includes("!")) {
    throw new Error("voice: no exclamation marks, the pillow stays serene");
  }
  if (!entry.endsWith(".")) {
    throw new Error("voice: the defence closes with a full stop, case closed");
  }
  for (const anchor of ["not your schedule", "dream about being early"]) {
    if (!entry.includes(anchor)) {
      throw new Error(`voice: entry must keep the anchor "${anchor}"`);
    }
  }
}
checkVoice(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written to ${outputDir} (${ENTRY.length} chars)`);
console.log(ENTRY);
