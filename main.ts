import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entry = "You watered me 31 times in January and twice since March, moved me to a 'brighter' windowsill facing a brick wall, and buried the dead fern as 'a warning.' I photosynthesize out of spite.";

assert(entry.length > 0, "Entry must not be empty");
assert(!/[\r\n\u0085\u2028\u2029]/u.test(entry), "Entry must be a single line");
const characterCount = Array.from(entry).length;
assert(characterCount <= 199, "Entry must be at most 199 characters");
// Preserve the required size as well as the general bounty constraints.
assert.equal(characterCount, 187, "Entry must be exactly 187 characters");
assert.equal(Buffer.byteLength(entry, "utf8"), 187, "Entry must be exactly 187 UTF-8 bytes");

const outputPath = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR + "/entry.txt"
  : "/output/entry.txt";
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry, "utf8");
