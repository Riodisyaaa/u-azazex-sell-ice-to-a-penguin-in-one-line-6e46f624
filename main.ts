// Sell Ice to a Penguin in One Line — make.fun bundle program/v1.
// Writes exactly one pitch line to /output/entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Don't eat this ice \u2014 flash it at the iceberg's rooftop bar and the bouncer waves you in: premium cubes are the only ID a penguin ever needs.";

// Gate: the entry must be 1-199 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-199 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
