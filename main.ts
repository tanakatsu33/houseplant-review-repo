import { mkdirSync, writeFileSync } from "node:fs";

const text = "He waters me only when guests are coming, like I'm not a plant, I'm staging — six compliments for my leaves, zero follow-ups on my roots; I remain, technically, décor with a grudge.";

function validateEntry(entry: string): void {
  // Count Unicode code points, rather than UTF-16 code units.
  const characterCount = Array.from(entry).length;
  if (characterCount === 0) throw new Error("Entry must not be empty.");
  if (/[\r\n\u2028\u2029]/u.test(entry)) {
    throw new Error("Entry must be a single line.");
  }
  if (characterCount > 199) throw new Error("Entry exceeds 199 characters.");
}

validateEntry(text);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
