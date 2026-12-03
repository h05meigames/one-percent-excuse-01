import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse: one original line, the excuse a laptop gives
// for dying at one percent battery.
//
// v1: the laptop frames its death as a resignation, not a failure — it
// warned the owner at 20%, 10%, and 5%, and the owner kept scrolling.
// Petty, laptop-voiced, and a real comic turn instead of a flat
// statement about a dead battery.
//
// v3 (revision): same setup, sharper payoff — "I am resigning,
// effective immediately" was a formal HR joke with no sting, so the
// laptop now quits AND takes revenge: "I am taking your unsaved work
// with me." Unsaved work is the most laptop-specific hostage there
// is (phones autosave; laptops lose your document), so the threat
// lands as a real consequence of ignoring the warnings, not just a
// quip. "Quitting" is also blunter than "resigning" — less corporate,
// more fed up.
const line =
  "You ignored my warnings at 20%, 10%, and 5% to open one more tab. I am not dying — I am quitting, and I am taking your unsaved work with me.";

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
