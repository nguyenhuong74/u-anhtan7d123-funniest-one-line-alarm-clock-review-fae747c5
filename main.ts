// Funniest One-Line Alarm Clock Review — make.fun entry
//
// Draft candidates (all reviews of THIS clock: bedside glow, 6:30 shriek,
// nine-minute snooze):
//   1. "Five stars: it screams at 6:30 sharp, and its snooze button has
//      taught me to bargain like a hostage negotiator before coffee."
//   2. "This clock doesn't wake me; at 6:30 it evicts my soul, then offers
//      nine-minute leases via the snooze button."
//   3. "Its 6:30 shriek could raise the dead, but the snooze button lets me
//      postpone resurrection in nine-minute instalments."
//   4. "This alarm clock glows all night, shrieks at 6:30 in the morning,
//      and then its snooze button sells my sleep back to me nine minutes
//      at a time."
//
// Self-review:
//   - #1 opens with the stock "five stars" review cliché and the hostage
//     bargain is a familiar snooze gag; weakest.
//   - #2 "evicts my soul / nine-minute leases" is sharp and specific, but
//     the landlord metaphor needs a beat to land half-awake.
//   - #3 resurrection twist is funny and very specific, but "instalments"
//     is a slightly bookish word for a bleary blurb.
//   - #4 has the best engine: the clock literally sells back sleep it stole,
//     in exact nine-minute units. It is wordy, though — "This alarm clock"
//     and "in the morning" do no work, and it ends flat with no punchline.
//   Winner: #4's idea, pending a tightening pass after a test run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after test run: the draft above measured 142 chars (over the
// 140 cap) and ended flat. Cut "This alarm clock", "in the morning" and
// "then its ... button"; spend the saved room on the verdict the review
// was missing — "extortion, but punctual" — so the line now reviews the
// clock (glow, 6:30 shriek, nine-minute snooze) and lands a punchline.
const line =
  "Glows all night, shrieks at 6:30, then Snooze sells my sleep back to me nine minutes at a time: extortion, but punctual.";

// Gate: UTF-8 text, 1-140 characters, single line, not only whitespace.
if (line.trim().length === 0) throw new Error("entry line is blank");
if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be one line");
const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} chars, must be 1-140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${chars}-char review to ${join(outDir, "entry.txt")}`);
