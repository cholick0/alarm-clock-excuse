import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496
//
// One line, at most 200 characters, in the alarm clock's own voice.
// The clock did its job at 7:00; nine slaps of the snooze button, each
// sold as "five more minutes", turned a wake-up call into a negotiation —
// and the twist is who the hostage in that negotiation turned out to be.

const ENTRY =
  'I rang at 7:00; you slapped snooze nine times, calling each one "five more minutes," until I realized the hostage in this negotiation was me.';

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Self-check gate mirroring the bounty rules: 1-200 characters, exactly
// one line, and not only whitespace.
function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Verify the file on disk holds exactly the bytes we intended to write,
// so a partial write or a stray newline can never slip through silently.
function verifyWritten(path: string, expected: string): void {
  const onDisk = readFileSync(path);
  const wanted = Buffer.from(expected, "utf8");
  if (!onDisk.equals(wanted)) {
    throw new Error(
      `read-back mismatch: disk holds ${onDisk.length} bytes, expected ${wanted.length}`,
    );
  }
}

checkEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
verifyWritten(OUTPUT_PATH, ENTRY);
console.log(
  `wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH} (read-back verified)`,
);
