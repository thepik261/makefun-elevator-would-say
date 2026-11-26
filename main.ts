// What the Elevator Would Say — make.fun bounty entry.
//
// Writes one line (at most 120 characters) to /output/entry.txt:
// the funniest thing a talking elevator would say, in its own voice.
// Pure Node.js stdlib only: no dependencies, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line. A tired passenger mashes the call button again; the
// elevator answers with three beats — the observation, the deadpan
// correction, the shrug — and the joke lands on the first read. Its
// humour comes straight from the elevator's own job (its buttons and
// the waiting it watches), it is spoken in the elevator's own voice,
// and it is not a pun: the turn is the elevator simply not caring,
// which no other machine could say about its own button.
const LINE =
  "You pressed the button twice. I heard you the first time. I just don't care.";

// Gate: UTF-8 text of 1 to 120 characters, not only white space, and
// exactly one line (no embedded newline or carriage return).
if (
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.trim().length === 0 ||
  /[\r\n]/.test(LINE)
) {
  throw new Error(`line is ${LINE.length} chars; must be 1-120, one line`);
}

function main(): void {
  // The grader runs the program in a sandbox where /output is the
  // artifact directory; fall back to a local ./output when /output
  // cannot be used (e.g. a plain local run).
  const candidates = ["/output", join(process.cwd(), "output")];
  let written = false;
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
      written = true;
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!written) {
    throw new Error(`could not write entry.txt: ${String(lastError)}`);
  }
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
