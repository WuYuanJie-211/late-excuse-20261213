// Funniest Excuse for Being Late — one-line entry writer.
// Writes the entry line to /output/entry.txt as UTF-8 with mode 0644.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const GATE_MAX_CHARS = 200;

const entry =
  "My GPS rerouted me through a parade, and I got peer-pressured into waving.";

function main(): void {
  const charCount = [...entry].length;
  if (charCount < 1 || charCount > GATE_MAX_CHARS) {
    throw new Error(`entry length ${charCount} outside gate 1..${GATE_MAX_CHARS}`);
  }
  // One line only: no embedded newline, no padding the gate could misread.
  if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
    throw new Error("entry must be a single unpadded line");
  }
  const byteCount = new TextEncoder().encode(entry).length;
  if (byteCount > GATE_MAX_CHARS) {
    throw new Error(`entry is ${byteCount} UTF-8 bytes, over the ${GATE_MAX_CHARS} gate`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, "utf8");
  chmodSync(OUT_FILE, 0o644);
}

main();
