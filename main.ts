import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse: one original line, the excuse a laptop gives
// for dying at one percent battery.
//
// v1: the laptop frames its death as a resignation, not a failure — it
// warned the owner at 20%, 10%, and 5%, and the owner kept scrolling.
// Petty, laptop-voiced, and a real comic turn instead of a flat
// statement about a dead battery.
//
// v4 (revision): fresh angle — the battery's heroic endurance, not the
// warnings. Every laptop owner knows the last 1% mysteriously lasts
// twenty minutes; this laptop spent that miracle on the owner's behalf
// and watched it get wasted on cat videos instead of saving. The
// payoff is a retirement, not a death: "I am retiring, effective
// immediately" — the laptop frames its shutdown as a dignified exit
// after loyal service, which is funnier than dying, and "retiring"
// lands differently from v3's "quitting" (no revenge, no hostage
// unsaved work — just a fed-up employee handing in its notice).
const line =
  "My last 1% lasted twenty minutes while you scrolled. You wasted it on cat videos, so I am not dying — I am retiring, effective immediately.";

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
