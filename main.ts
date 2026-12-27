// The Real Alarm Saw Everything
// (u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) a funny one-line excuse for
// a Monday morning disaster, (2) laugh on first read through a
// surprise turn, not a strained pun, (3) specific and lived-in,
// not a generic late-for-work line, (4) whole joke in one breath,
// no warm-up, (5) natural said aloud, textable. The judge's note:
// a small disaster made enormous, entirely the alarm clock's
// fault. Gate: 1-160 characters, one line.
//
// Design (makefun-winning-patterns §0/§1): blind round, titles
// only — the 816-entry field's canonical motifs are the alarm
// (225 titles), ate (133), snooze (31) and dream (26), so this
// keeps alarm+snooze+dream and executes with one unique detail
// (§0): the real alarm watched the whole dream-snooze and said
// nothing. 6:45 and 8:12 are the load-bearing specifics (§1.3) —
// the two clock times measure the disaster — and the close is a
// new fact (§1.4): the real alarm chose silence. Anti-rigidity
// deviation (§6): no "Sorry" opener, no em-dash twist; two flat
// witness-report sentences instead.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "My 6:45 alarm rang inside my dream, so I snoozed it there and woke at 8:12.";
const CLOSE = "The real alarm saw everything and said nothing.";

const LINE = `${SETUP} ${CLOSE}`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE) || LINE.includes("@")) {
  throw new Error("line must not contain a link or handle");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
// Revision 1: disaster guard — the excuse only works if the
// snooze happens inside the dream; snoozing a real alarm is the
// field's plain snooze line (31 titles), so pin "inside my dream".
if (!SETUP.includes("rang inside my dream, so I snoozed it there")) {
  throw new Error("setup must keep the snooze inside the dream");
}
// Revision 2: specifics guard — 6:45 and 8:12 are one mechanism,
// not two decorations: the gap between them is the size of the
// disaster, and dropping either time ("this morning", "late")
// turns a lived-in scene into the generic line criterion 3 bans.
if (!SETUP.includes("6:45") || !SETUP.includes("8:12")) {
  throw new Error("setup must keep both clock times, 6:45 and 8:12");
}
// Revision 3: close guard — the real alarm's silence is the new
// fact that puts the whole disaster on the alarm clock, exactly
// where the judge's note wants the blame; ending on waking up
// instead would leave the sleeper holding all of it.
if (!LINE.endsWith("saw everything and said nothing.")) {
  throw new Error("close must end on the real alarm saying nothing");
}
const lower = LINE.toLowerCase();
for (const stock of ["unionized", "witness protection", "hostage", "keys in the fridge"]) {
  if (lower.includes(stock)) {
    throw new Error(`stock field motif banned: ${stock}`);
  }
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
