// Bitcoin Next Friday: One Number, One Reason
// One short line: a single exact Bitcoin USD number for next Friday
// (Friday 18 Dec 2026) plus the sharpest single reason behind it.
// Deterministic, Node 22+ stdlib only, no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "$49,380 next Friday: a reclaim of $48,400 triggers crowded-short covering into thin year-end liquidity, after nine straight weekly declines left positioning washed out.";

const MAX_WORDS = 30;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty: expected '<$NN,NNN> next Friday: <reason>.'");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line: found a line break");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Single spaces only: tabs and runs of 2+ spaces would make the printed
  // line differ byte-for-byte from a cleanly typeset copy of the same words.
  const tabAt = line.indexOf("\t");
  if (tabAt !== -1) {
    throw new Error(`entry must use single spaces only: found a tab at index ${tabAt}`);
  }
  const doubleSpace = / {2,}/.exec(line);
  if (doubleSpace) {
    throw new Error(
      `entry must use single spaces only: found ${doubleSpace[0].length} ` +
        `consecutive spaces at index ${doubleSpace.index}`,
    );
  }
  if (/ [.,:;!?]/.test(line)) {
    throw new Error("entry must not put a space before punctuation");
  }

  const words = line.split(" ");
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, cap is ${MAX_WORDS}`);
  }

  // Exactly the target-price pattern, anchored at the start: a five-figure
  // BTC price with comma grouping and no cents, then "next Friday: ",
  // then the reason, ending in a single full stop. This rejects lookalikes
  // such as "$49380 next Friday:", "$49,380.00 next Friday:", and a price
  // buried mid-sentence instead of leading the line.
  const target = /^\$(\d{2}),(\d{3}) next Friday: (\S.*)\.$/.exec(line);
  if (!target) {
    throw new Error(
      "entry must match exactly '$NN,NNN next Friday: <reason>.' " +
        "(comma-grouped five-figure price, no cents, one trailing period)",
    );
  }
  if (target[3].endsWith(".")) {
    throw new Error("entry must end with a single period, not '..' or an ellipsis");
  }
  if (target[3].includes(":")) {
    throw new Error("entry must have exactly one colon, after 'next Friday'");
  }

  // Every dollar amount anywhere in the line (target and any level named in
  // the reason) must be fully comma-grouped: reject "$48400" and "$48,40".
  for (const amount of line.matchAll(/\$[0-9][0-9,]*/g)) {
    if (!/^\$\d{1,3}(,\d{3})+$/.test(amount[0])) {
      throw new Error(
        `dollar amount '${amount[0]}' at index ${amount.index} is not ` +
          "comma-grouped (expected e.g. '$48,400')",
      );
    }
  }

  // No range: reject en-dash/em-dash/hyphen between two numbers and "to $".
  if (/\$\d[\d,]*\s*[-–—]\s*\$?\d/.test(line) || /\bto\s+\$/.test(line)) {
    throw new Error("entry must give one target number, not a range");
  }

  // The reason must be substantive, not a stub: at least eight words, so the
  // single mechanism (trigger, flow, backdrop) is actually stated.
  const reasonWords = target[3].split(" ");
  if (reasonWords.length < 8) {
    throw new Error(
      `reason is ${reasonWords.length} words, need at least 8 for one concrete mechanism`,
    );
  }

  // Internal consistency of the squeeze call: any level named in the reason
  // is a trigger the price must reclaim, so it must sit strictly below the
  // target. A trigger at or above the target would contradict the mechanism.
  const targetUsd = Number(`${target[1]}${target[2]}`);
  for (const amount of target[3].matchAll(/\$([0-9,]+)/g)) {
    const levelUsd = Number(amount[1].replaceAll(",", ""));
    if (levelUsd >= targetUsd) {
      throw new Error(
        `trigger level '$${amount[1]}' must be below the $${target[1]},${target[2]} target`,
      );
    }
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

// Read-back check: what landed on disk must be byte-for-byte the validated
// line plus one trailing newline — no truncation, encoding drift, or extra
// blank line between printing and the file a grader reads.
const onDisk = readFileSync(written, "utf8");
if (onDisk !== LINE + "\n") {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(LINE + "\n")}, got ${JSON.stringify(onDisk)}`,
  );
}

console.log(LINE);
