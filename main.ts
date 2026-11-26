import { writeFileSync, renameSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "One star: too bright at 3am, changes shape without warning, and the tides are never on time. Would not orbit again.";

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), "/output/entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });

const tmpPath = `${outputPath}.tmp`;
writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, outputPath);

const actual = readFileSync(outputPath, "utf8");
if (actual !== LINE) throw new Error("entry.txt does not match the expected line byte-for-byte");
if (actual.length > 120) throw new Error("entry exceeds 120 characters");
if (actual.length < 1) throw new Error("entry is empty");
if (actual.trim().length === 0) throw new Error("entry is whitespace-only");
if (actual.includes("\n") || actual.includes("\r")) throw new Error("entry must be a single line with no newline");
console.log(`Wrote ${actual.length} characters to ${outputPath}`);
