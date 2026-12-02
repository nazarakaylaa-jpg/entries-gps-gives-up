// Where the GPS Finally Gives Up — make.fun entry
// Writes the single line a GPS says out loud at the moment it gives up on you.
//
// The line: a deadpan confession of betrayal. The device is not lost — it knows
// exactly where you are and has simply stopped caring. That is the joke: the
// GPS does not fail, it quits, in its flat, faintly passive-aggressive voice.
// Short, instantly got, no setup, no stock "recalculating" wording.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I know exactly where you are. I just stopped caring.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
