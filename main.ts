// Funniest CAPTCHA One-Liner — make.fun entry
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// Writes exactly one line to /output/entry.txt: the funniest thing a
// CAPTCHA challenge could say to a human proving they are not a robot.
// Deterministic, no network, exit 0.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, in the machine's own voice: suspicious, holding a tiny bit of
// power, and fake-polite. Original to this session.
const LINE =
  "Click all the traffic lights. Don't sigh \u2014 I can see that too, and it's not helping your case.";

const outDir = "/output";

function main(): void {
  // Gate: 1-200 characters, one line, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }

  // Never delete /output itself (grader EPERM lesson); create if missing.
  // Write exactly the line with no trailing newline, so the file content
  // is exactly one line of 1-200 characters — no ambiguity for the gate.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
}

main();

