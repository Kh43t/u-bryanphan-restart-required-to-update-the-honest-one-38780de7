// Restart Required to Update: The Honest One-Line Popup
// make.fun entry — writes exactly one honest line to /output/entry.txt
// Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Restart required to install updates. I waited until you had 40 tabs open, an essay due in 2 hours, and zero patience — then I chose now.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE: string = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Write the line exactly as-is: no trailing newline, UTF-8, deterministic.
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
}

main();
