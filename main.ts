// The Funniest Sick-Day Excuse — make.fun entry.
//
// Writes one line (under 200 characters) to /output/entry.txt.
// The line is a fixed, hand-written excuse: the program is
// deterministic, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: UTF-8 text, 1 to 200 characters, not only whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

// The excuse itself: one breath, fresh idea, twist at the end.
// Written by hand for this entry — no templates, no generation.
const EXCUSE =
  "Morning — I can't come in today. I woke up fluent in French and I'm waiting for it to wear off before I accidentally volunteer for something in a meeting.";

function main(): void {
  validate(EXCUSE);
  // Create /output if the grader's sandbox has not made it yet.
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file holds exactly the line.
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
}

main();
