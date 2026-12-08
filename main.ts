// Variant A — dry, witty performance review.
// The plant writes its caretaker's annual review, in the plant's own voice:
// honest about light, watering, and neglect, with the dry formality of HR.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

// The one-line review, written by the plant about its human.
const REVIEW: string =
  "Performance review: excellent on sunlight, inconsistent on watering — I've been thriving on neglect and spite since March.";

function validate(line: string): string {
  const trimmed: string = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Review must not be empty.");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `Review is ${trimmed.length} characters; the limit is ${MAX_CHARS}.`,
    );
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  return trimmed;
}

function main(): void {
  const line: string = validate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
