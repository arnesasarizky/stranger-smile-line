// One sentence that makes a stranger smile.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic, no dependencies, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You look like someone who was about to have a much better day than they planned, so consider this your first sign of it.";

function countTerminators(text: string): number {
  return (text.match(/[.!?]/g) ?? []).length;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} characters, must be 1-280`);
  }
  // One sentence: exactly one sentence-terminating mark, at the end.
  if (countTerminators(text) !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\//.test(text) || /0x[0-9a-fA-F]{20,}/.test(text)) {
    throw new Error("entry must not contain links or wallet addresses");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
