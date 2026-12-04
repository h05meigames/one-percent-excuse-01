import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

function fail(message: string): never {
  console.error(`verify_written: ${message}`);
  process.exit(1);
}

// Re-read entry.txt after writing it and prove the file on disk is
// exactly the line the grader will read: byte-identical to the
// in-memory line, exactly one line, no trailing newline, and still
// 1–200 code points. A silent write failure, encoding slip, or stray
// newline would otherwise pass unnoticed, because the gate above only
// checks the in-memory string. Exit non-zero with a clear error on
// any mismatch.
function verify_written(outDir: string, expected: string): void {
  const path = `${outDir}/entry.txt`;
  let actual: Buffer;
  try {
    actual = readFileSync(path);
  } catch (err) {
    fail(`could not read back ${path}: ${err instanceof Error ? err.message : err}`);
  }
  const expectedBytes = Buffer.from(expected, "utf8");
  if (!actual.equals(expectedBytes)) {
    fail(
      `entry.txt is not byte-identical to the entry line ` +
        `(file ${actual.length} bytes, expected ${expectedBytes.length} bytes)`,
    );
  }
  const text = actual.toString("utf8");
  if (text.endsWith("\n") || text.endsWith("\r")) {
    fail("entry.txt has a trailing newline");
  }
  if (text.split("\n").length !== 1) {
    fail(`entry.txt must be exactly one line, got ${text.split("\n").length} lines`);
  }
  const points = [...text].length;
  if (points < 1 || points > 200) {
    fail(`entry.txt must be 1–200 code points, got ${points}`);
  }
  console.log(`verify_written: ok (${points} code points, ${actual.length} bytes, one line)`);
}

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

// Fault-injection self-test (tests only, never used by the grader):
// MAKEFUN_SELFTEST_CORRUPT=truncate|newline|wrong-bytes deliberately
// corrupts entry.txt after the write so the verifier below must fail.
// Run: MAKEFUN_SELFTEST_CORRUPT=truncate MAKEFUN_OUTPUT_DIR=out node main.ts
// must exit 1 with a verify_written error.
const corrupt = process.env.MAKEFUN_SELFTEST_CORRUPT;
if (corrupt === "truncate") {
  writeFileSync(`${out}/entry.txt`, line.slice(0, 10), "utf8");
} else if (corrupt === "newline") {
  writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
} else if (corrupt === "wrong-bytes") {
  writeFileSync(`${out}/entry.txt`, line.replace("cat videos", "dog videos"), "utf8");
} else if (corrupt) {
  throw new Error(`unknown MAKEFUN_SELFTEST_CORRUPT value: ${corrupt}`);
}
verify_written(out, line);
