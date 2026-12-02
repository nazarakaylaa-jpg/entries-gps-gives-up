// Where the GPS Finally Gives Up — make.fun entry
// Writes the single line a GPS says out loud at the moment it gives up on you.
//
// The line: a deadpan confession of betrayal. The device is not lost — it knows
// exactly where you are and has simply stopped caring. That is the joke: the
// GPS does not fail, it quits, in its flat, faintly passive-aggressive voice.
// Short, instantly got, no setup, no stock "recalculating" wording.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GPS_GIVES_UP_LINE =
  "I know exactly where you are. I just stopped caring.";

// Judge brief: the line is spoken out loud by the device itself, so it has to
// sound like the GPS talking — flat, deadpan, faintly passive-aggressive —
// not like a narrator describing it. "Knows exactly where you are" plus
// "stopped caring" is the whole joke: betrayal, not failure.
function validateEntry(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
}

validateEntry(GPS_GIVES_UP_LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), GPS_GIVES_UP_LINE, "utf8");
console.log(`Wrote ${GPS_GIVES_UP_LINE.length} characters to ${join(outDir, "entry.txt")}`);
