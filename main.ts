// Bitcoin Next Friday: One Number, One Reason
// One short line: a single exact Bitcoin USD number for next Friday
// (Friday 18 Dec 2026) plus the sharpest single reason behind it.
// Deterministic, Node 22+ stdlib only, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "$49,380 next Friday: a reclaim of $48,400 triggers crowded-short covering into thin year-end liquidity, after nine straight weekly declines left positioning washed out.";

const MAX_WORDS = 30;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) throw new Error("entry is empty");
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, cap is ${MAX_WORDS}`);
  }
  // Must contain an exact dollar number with comma grouping, e.g. $49,380.
  if (!/\$\d{1,3}(,\d{3})+/.test(line)) {
    throw new Error("entry must contain an exact $ number with commas");
  }
  // No range: reject en-dash/em-dash/hyphen between two numbers and "to $".
  if (/\$\d[\d,]*\s*[-–—]\s*\$?\d/.test(line) || /\bto\s+\$/.test(line)) {
    throw new Error("entry must give one number, not a range");
  }
}

validate(LINE);

const here = dirname(fileURLToPath(import.meta.url));
const candidates = ["/output/entry.txt", join(here, "output", "entry.txt")];

let written: string | null = null;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, LINE + "\n", "utf8");
    written = target;
    break;
  } catch {
    // fall through to the next candidate
  }
}
if (!written) throw new Error("could not write entry.txt to any output path");

console.log(LINE);
