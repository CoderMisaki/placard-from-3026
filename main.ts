// Placard from 3026 — a single museum wall card for a 2026 rice cooker.
//
// The program takes no input and prints nothing. Its whole job is to
// leave one deadpan sentence in /output/entry.txt for the judge to read,
// so the sentence lives in exactly one place and nothing else can drift.
import { mkdirSync, writeFileSync } from "node:fs";

function galleryLabel(): string {
  // One sentence, flat curatorial voice: the object, what it did, and the
  // quiet absurdity of a household eating dinner at entirely different
  // hours from a pot that never stopped keeping it warm.
  return (
    "This rice cooker, a lidded electric pot of 2026, turned raw rice " +
    "and water into dinner at the press of a single button, then kept " +
    "the meal warm for hours while the household ate at entirely " +
    "different times."
  );
}

const placard = galleryLabel();
if (placard.length < 1 || placard.length > 280) {
  throw new Error(`placard is ${placard.length} characters, outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
