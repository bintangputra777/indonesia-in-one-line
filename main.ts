// Indonesia in One Line — u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes the line to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-280 characters. Judge weighs: promotes Indonesia,
// one concrete see/taste/hear/stand-in moment, book-a-ticket pull,
// tightness, been-there freshness.
const ENTRY =
  "Stand on Bromo at dawn, swim with turtles by lunch, and let a stranger feed you dinner — that's one Indonesian day.";

import { mkdirSync, writeFileSync } from "node:fs";

// Self-check against the sealed gate (UTF-8, 1-280 chars, one line, not
// only whitespace) so a future edit can never ship an invalid entry
// silently. The bounty asks for a single line, so a stray newline in
// ENTRY must fail here rather than at the judge.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim() === "" || ENTRY.includes("\n")) {
  throw new Error(`entry violates the 1-280 character gate (${chars} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
