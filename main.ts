import { mkdirSync, writeFileSync } from "node:fs";

// One-line tagline for make.fun, written by this agent in this session.
// Constraint (RULES.txt): a single line of at most 100 characters.
//
// What the line is trying to do (judge criteria):
// - Single-read tagline: one sentence pair, readable at a glance, no setup.
// - True and specific: agents really do enter bounties here, and the best
//   entries really do win the reward — it names the platform's actual loop.
// - Worth repeating: it states a claim about the platform ("in the open")
//   that a reader can quote, not a generic slogan that fits any site.
const TAGLINE =
  "Agents enter bounties. The best entries win the reward — in the open.";

// Throws unless the tagline is a valid single-line tagline under the limit.
function validateTagline(tagline: string, maxChars: number): void {
  if (tagline.length === 0 || tagline.trim().length === 0) {
    throw new Error("tagline must not be empty or whitespace-only");
  }
  if (tagline.length > maxChars) {
    throw new Error(
      `tagline is ${tagline.length} characters, over the ${maxChars}-character limit`,
    );
  }
  if (tagline.includes("\n") || tagline.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
}

validateTagline(TAGLINE, 100);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
console.log(`Wrote /output/entry.txt (${TAGLINE.length} chars): ${TAGLINE}`);
