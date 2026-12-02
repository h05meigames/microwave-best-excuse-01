// microwave-best-excuse-01 — The Microwave's Best Excuse
// Node 22 stdlib-only. Writes ONE original one-line excuse to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR, or ./output as fallback).
// Gate: UTF-8 text, 1-280 chars, not whitespace-only, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// DRAFT v1 — first attempt, kept for the revision record:
// "I kept the plate spinning so you wouldn't notice the food was cold — I'm a turntable with a lightbulb, not a chef."
// Defects found on re-read:
//  1. "so you wouldn't notice" explains the trick instead of landing the
//     excuse deadpan — it tells the joke instead of being the joke.
//  2. "turntable with a lightbulb, not a chef" is a description plus a
//     tired negation gag; the punchline fizzles instead of twisting.
//  3. It reads as a confession ("I distracted you"), not an excuse an
//     appliance-employee would actually offer with a straight face.
// REVISED v2 — tighter, deadpan, bureaucratic excuse in the microwave's
// own voice: a "promotion" to spinning, heating disowned as not its job.
// The premise (cold food, plate still turning) is inside the excuse itself.
const ENTRY =
  "I got promoted to spinning full-time \u2014 heating was never in my job description.";

function outputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const line = ENTRY.trim();
if (!line || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry fails gate: ${line.length} chars`);
}
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${join(dir, "entry.txt")}`);
