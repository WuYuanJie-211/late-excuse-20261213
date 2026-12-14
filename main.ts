// Funniest Excuse for Being Late — one-line entry writer.
// Writes the entry line to /output/entry.txt as UTF-8 with mode 0644.

import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const GATE_MAX_CHARS = 200;

const entry =
  "Sorry I'm late, I negotiated five more minutes of sleep and lost custody of the morning.";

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
  // Read back what actually landed: content must equal the entry exactly,
  // and the file mode must be 0644 so the grader (a different identity)
  // can read it. Fail loudly otherwise instead of shipping a bad entry.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== entry) {
    throw new Error(`read-back mismatch: file holds ${JSON.stringify(written)}`);
  }
  const mode = statSync(OUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
  }
}

main();
