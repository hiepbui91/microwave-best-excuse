import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate wants one line of 1-280 characters and the judge wants one
// sentence, so guard both: a single sentence, a single line, no second
// sentence hiding after a full stop.
const LINE =
  "I kept the plate spinning for the full two minutes because stopping would mean admitting the soup was never going to get warm, and I am not ready for that conversation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry length ${text.length} is outside 1..280`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.slice(0, -1).includes(". ")) {
  throw new Error("entry must be a single sentence");
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
