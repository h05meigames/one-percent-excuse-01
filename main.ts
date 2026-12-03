import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse: one original line, the excuse a laptop gives
// for dying at one percent battery.
//
// v1: the laptop frames its death as a resignation, not a failure — it
// warned the owner at 20%, 10%, and 5%, and the owner kept scrolling.
// Petty, laptop-voiced, and a real comic turn instead of a flat
// statement about a dead battery.
//
// v2 (revision): "I warned you ... and you kept scrolling" -> "You
// ignored my warnings ... to open one more tab." Two real weaknesses
// fixed: (1) "kept scrolling" is a phone habit, not a laptop one —
// "one more tab" is the specific laptop sin that actually drains the
// battery, so the accusation now fits the machine speaking; (2) "You
// ignored" puts the blame on the owner up front, so the resignation
// payoff lands harder than the passive "I warned you."
const line =
  "You ignored my warnings at 20%, 10%, and 5% to open one more tab. I am not dying — I am resigning, effective immediately.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Count Unicode code points (not UTF-16
// units or bytes) and fail loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line must be 1–200 code points, got ${codePoints}`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
