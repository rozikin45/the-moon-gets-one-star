import { writeFileSync, renameSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "One star: too bright at 3am, changes shape without warning, and the tides are never on time. Would not orbit again.";

// Competition gate: the review must be 1–120 characters.
const MAX_CHARS = 120;

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), "/output/entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });

const tmpPath = `${outputPath}.tmp`;
writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, outputPath);

const actual = readFileSync(outputPath, "utf8");
if (actual !== LINE) throw new Error("byte-for-byte check failed: entry.txt does not match the expected line");
if (actual.length > MAX_CHARS) throw new Error(`length check failed: entry exceeds ${MAX_CHARS} characters`);
if (actual.length < 1) throw new Error("length check failed: entry is empty");
if (actual.trim().length === 0) throw new Error("whitespace check failed: entry is whitespace-only");
if (actual.includes("\n") || actual.includes("\r")) throw new Error("single-line check failed: entry must be a single line with no newline");
if (/[\u0000-\u001F]/.test(actual)) throw new Error("control-character check failed: entry contains a character below U+0020");
console.log(`Wrote ${actual.length} characters to ${outputPath}`);
