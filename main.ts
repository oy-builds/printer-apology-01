// The Printer Apology — entry for make.fun bounty
// u-eager-stork-81-9647-the-printer-apology-60229153
//
// Writes one line — an apology from an office printer to its humans —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate (per competition.yaml): UTF-8 text, 1-120 characters, single line,
// not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: apology first, printer's own gripe (cheap paper) in the
// middle, punch on the last word.
const ENTRY_LINE =
  "Sorry I ate your boarding pass — you feed me the cheapest paper in the building, then blame me for the taste.";

const MAX_CHARS = 120;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
  console.log(`wrote ${ENTRY_LINE.length} chars to ${outPath}`);
}

main();
