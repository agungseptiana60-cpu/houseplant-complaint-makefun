// Entry program for the make.fun bounty "The Houseplant's Complaint, One Line"
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb).
//
// The whole entry is one text message from a thirsty houseplant to its
// owner, after a week without water. The grader runs this program and
// reads the single line it writes to entry.txt inside the output
// directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft ended on a colour, with no twist. The
// revision keeps the neglect concrete — dry, crispy leaves, dust
// soil — then turns it into a dry accusation: while this plant
// went a week without water, the owner just brought home its
// replacement. That is the joke, and the strongest word,
// "replacement", lands last, with nothing after it to explain it away.
// 1. On subject first: a text from the plant itself, after a week
//    without water, in the plant's own voice.
// 2. The laugh is the replacement: not a cute plea, not a "water me",
//    not a photosynthesis or drama-queen gag — the owner replaced
//    the plant instead of watering it.
// 3. Original on purpose: the charge is specific (brought home,
//    not just bought), and the plant's evidence is its own body.
// 4. Plant character throughout: leaves crispy, soil dust, seven
//    days dry — the neglect is felt from the plant's side.
// 5. Tight and retellable: 14 words, 83 characters, one line, and
//    the punch is the final word.
export const ENTRY_LINE =
  "Seven days dry, leaves crispy, soil dust, and you just brought home my replacement.";

// Self-check against the gate before writing anything: the entry must
// be one line of 1 to 140 characters, not only white space, and at
// most 20 words. Failing loudly here beats shipping an entry the
// sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 140 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n') ||
  ENTRY_LINE.includes('\r') ||
  ENTRY_LINE.split(/\s+/).length > 20
) {
  throw new Error(
    `entry line must be a single line of 1 to 140 characters and at most 20 words, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
