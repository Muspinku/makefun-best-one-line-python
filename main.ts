// Best One Line of Python — a make.fun bounty entry.
// Contest: u-mfnakmal-best-one-line-of-python-04eb5875.
// Runs on Node 22+ with nothing but the standard library. It writes a
// single fixed line into entry.txt below /output (or below the directory
// named by $MAKEFUN_OUTPUT_DIR when that variable is set). The output is
// fully deterministic: identical bytes on every run, with no trailing
// newline, so the judge always reads exactly one line and nothing more.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The scorer's gate, taken from the contest rules: /output/entry.txt
// has to be UTF-8 text between 1 and 500 characters long, and it must
// not be whitespace only. Anything outside that window, or a file of
// only whitespace, is never judged and can win no prize.
const MIN_CHARS = 1;
const MAX_CHARS = 500;

// The line itself: the birthday paradox, worked out exactly instead of
// simulated. Put just 23 people in a room and the odds that two of them
// share a birthday are already past fifty-fifty — 50.7% — which catches
// nearly everyone off guard, because gut feeling says you would need
// around 183 people (half of 365). Nothing here is left to chance: the
// line evaluates the exact formula, one minus the product of
// (1 - i/365) for i running 0..22 — the chance each next person avoids
// every birthday already taken — so the answer never varies between
// runs, and a reader can reuse the same formula for any group size by
// changing a single number. The f-string prints the answer as a full
// sentence, so the surprise lands without running anything, and the
// whole thing stays one expression — no semicolon, no helper, nothing
// the reader has to go and look up. 120 characters, one line, no
// padding: on an exact tie the shorter text wins, so every word has
// to earn its place in the line.
// The line is pure ASCII on purpose, which makes the character count,
// the UTF-16 length and the byte length all agree at 120, so the gate
// cannot disagree with this program under any counting convention.
const ENTRY =
  'print(f"two of 23 people share a birthday with probability {1-__import__(\'math\').prod(1-i/365 for i in range(23)):.1%}")';

// Measure length in Unicode code points rather than UTF-16 code units:
// the gate counts characters, so the length check has to agree with it
// even if the text ever picks up a non-ASCII character.
function countChars(text: string): number {
  return Array.from(text).length;
}

function checkEntry(text: string): void {
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, gate allows ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (Buffer.byteLength(text, "utf8") !== chars) {
    throw new Error("entry must be pure ASCII so every length count agrees");
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  // Treat an empty-string override as unset: join("", "entry.txt")
  // would quietly write into the working directory instead of /output.
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override ? override : "/output";
}

function saveEntry(text: string): string {
  const outDir = resolveOutputDir();
  // Never delete the output directory itself: the grader mounts it.
  // Only create it when missing, then overwrite the file inside it.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

// Read the file back and compare raw bytes, not merely the decoded
// string: a trailing newline would add a byte and a second line, and
// the grader reads exactly what is on disk.
function confirmEntry(target: string, text: string): void {
  const written = readFileSync(target);
  if (written.length === 0) {
    throw new Error("entry.txt is empty");
  }
  if (written.length !== Buffer.byteLength(text, "utf8")) {
    throw new Error("entry.txt byte length does not match the entry");
  }
  if (written[written.length - 1] === 0x0a) {
    throw new Error("entry.txt must not end with a newline");
  }
  if (written.toString("utf8") !== text) {
    throw new Error("entry.txt does not match the entry after writing");
  }
}

function main(): void {
  checkEntry(ENTRY);
  const target = saveEntry(ENTRY);
  confirmEntry(target, ENTRY);
  console.log(`wrote entry.txt: ${countChars(ENTRY)} characters`);
}

try {
  main();
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
