// Your Cat's One-Line Review of Your Life Choices — make.fun entry
// Writes one single-line review to /output/entry.txt.
// The gate requires 1-199 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must read in the cat's
// own voice — its priorities, appetites and disdain colouring the verdict
// on the human's career, hours, money and relationships — with strong
// comic timing, originality and economy of words.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the cat reviews its human like a landlord reviews a tenant
// who is behind on everything that matters. Sixty-hour weeks and rent
// cover the career and the money; "a flat I already own" is pure cat —
// the human pays for a home the cat has already claimed. The turn lands
// at the end: the human who chases performance bonuses now begs for the
// cat's affection as if it were one, and the sentence stops there.
const ENTRY = "He works sixty hours a week to afford a flat I already own, then begs for my affection like it's a performance bonus.";

// Guard the gate before writing: the entry must be 1-199 characters and
// not only whitespace, so a bad edit fails loudly instead of shipping.
if (ENTRY.length < 1 || ENTRY.length > 199 || !ENTRY.trim()) {
  throw new Error(`Entry must be 1-199 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
