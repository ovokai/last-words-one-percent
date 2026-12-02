// Last Words at One Percent — entry program (part 1 of 2).
// Writes the dying battery's single last line to /output/entry.txt.
// Zero dependencies: Node 22 standard library only. Deterministic output.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1 — The line itself.
// A phone battery at 1%, speaking its last words to its owner before the
// screen goes black. Petty, specific (charger, TikTok), short enough that a
// battery could plausibly have said it — and the kind of line you forward
// to a friend the second you read it.
const LAST_WORDS =
  "The charger was right there the whole time. You chose TikTok. I die as I lived: judging you.";

// Step 2 — Validate the line before anything touches the disk.
// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace,
// and the judge wants exactly one line of plain text: no label, no caption,
// no stage direction, no second line doing the work.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

// Step 3 — Resolve the output directory.
// The grader hands the program /output; locally an OUTPUT_DIR override lets
// us test without root. The path is always absolute, and we never delete
// the output directory itself — we only create it if it is missing.
function resolveOutputDir(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  if (!dir.startsWith("/")) {
    throw new Error(`output dir must be absolute, got ${dir}`);
  }
  mkdirSync(dir, { recursive: true });
  return dir;
}

// Step 4 — Write the entry file.
// Exactly the line, byte for byte, with no trailing newline: the file IS the
// line, so nothing extra can be mistaken for a caption or a second line.
function writeEntry(dir: string, line: string): string {
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  // The sandbox copies the output afterwards, so make it world-readable
  // and writable by its owner: mode 0644.
  chmodSync(target, 0o644);
  return target;
}

// Step 5 — Verify by reading the file back.
// The bytes on disk must equal the line exactly; a mismatch fails loudly
// instead of submitting a garbled entry.
function verifyEntry(target: string, line: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== line) {
    throw new Error(`verification failed: ${target} does not match the line`);
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${bytes} bytes to ${target}`);
  console.log(`entry: ${back}`);
}

// Step 6 — Run the steps in order.
function main(): void {
  validateLine(LAST_WORDS);
  const dir = resolveOutputDir();
  const target = writeEntry(dir, LAST_WORDS);
  verifyEntry(target, LAST_WORDS);
}

main();
