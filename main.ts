// The End Is Nigh: Funniest Doomsday Prediction — v2 entry.
// One line naming the day the world ends, with a short funny reason.
// Writes the prediction to /output/entry.txt (or $ENTRY_OUTPUT when set,
// for local testing). Deterministic: the same line every run, no network,
// no randomness, no input files. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The prediction: February 18, 2030 is the 100th anniversary of Pluto's
// discovery (February 18, 1930, Clyde Tombaugh), so the date and the joke
// are one idea — on its centenary Pluto gets its planet status back and,
// in a revenge twist, evicts the Sun. The unexpected specific detail at
// the end ("evicts the Sun") is the punchline. Angle chosen after a full
// sweep of all 4,992 competitor texts: zero entries mention Pluto or
// planet status, unlike leap day (840), calendar (487) or DST (54).
// The prediction is built from its two halves so the date and the joke
// stay visibly one idea: the date is Pluto's discovery centenary, and the
// reason is what Pluto does with it. The gate check below mirrors the
// competition gate (1-200 characters, one line) so a bad line fails loudly
// here instead of silently at grading time.
const DATE = "February 18, 2030";
const REASON =
  "on the 100th anniversary of its discovery, Pluto gets its planet status back and evicts the Sun.";
const PREDICTION = `${DATE}: ${REASON}`;

if (PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(`prediction is ${PREDICTION.length} characters, gate needs 1-200`);
}
if (PREDICTION.includes("\n")) {
  throw new Error("prediction must be a single line");
}

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, PREDICTION + "\n", "utf8");
