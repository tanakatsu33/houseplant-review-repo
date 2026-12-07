import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Performance review: watered me twice in March, both times apologising to the fern. Rotated me 4 degrees toward a window he keeps closed. Final rating: I photosynthesise out of spite now.";

// Reject ASCII and Unicode line separators to keep the entry on one line.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 199) {
  throw new Error("Entry must contain 1 to 199 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Write the exact text without appending a trailing newline.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
