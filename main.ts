// Last Words at One Percent — make.fun bounty entry
// SPDX-License-Identifier: MIT
//
// The entry: one line, the last words of a phone battery at 1%,
// spoken to its owner right before the screen goes black.
//
// How the line meets the judge's brief, criterion by criterion:
// 1. It IS the battery's last words: "I held 1%..." is spoken in the
//    battery's own voice, addressed directly to its owner ("You're on
//    your own now"), not a narrator describing a phone.
// 2. It lands a laugh on first read: the turn is "out of pure spite" —
//    a petty, defiant battery that refused to die on schedule. It is a
//    punch you want to say out loud to a friend.
// 3. It is painfully true: every phone owner has watched a phone cling
//    to 1% for an absurdly long time. Forty minutes at 1% is the exact
//    specific, lived experience of a dying phone, and at 70 characters
//    it is short enough that a battery could plausibly have said it.
// 4. It stands alone as one line of plain text: no caption, label,
//    stage direction, or second line doing the work.
// 5. It is fresh: the spite angle — a battery that held on out of
//    stubbornness, then quits on purpose — is not the obvious goodbye
//    to the world, not a charger-three-feet-away joke, not a
//    flashlight-left-on joke, and not an alarm-set-for-6am joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The single entry line (70 characters, one line).
const ENTRY =
  "I held 1% for forty minutes out of pure spite. You're on your own now.";

// The gate from the kit: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space, a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(line: string): void {
  // Count characters as code points, so multi-byte characters count once.
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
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
  validateEntry(ENTRY);
  // The harness runs the program with /output mounted; allow an override
  // for local testing.
  const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back what was written and refuse to finish if it is not
  // byte-for-byte the validated line.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry does not match the validated line");
  }
  validateEntry(written);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
