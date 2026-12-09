import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "I automated every light, lock, and plug so I'd never get up again. Now the lights think I've left.";

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`LINE must be 1..200 code points, got ${length}`);
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("LINE must not contain newline or CR characters");
  }
  if (line.trim() === "") {
    throw new Error("LINE must not be whitespace-only");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);

console.log(LINE);
console.log([...LINE].length);
