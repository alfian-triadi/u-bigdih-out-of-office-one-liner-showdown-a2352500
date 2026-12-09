import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I'm away recharging; if it's urgent, email me twice — the second one gets the version of me that answers.";

const outPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outPath), { recursive: true });
} catch {
  // Directory may already exist or be provided by the grader.
}

let writtenPath = outPath;
try {
  writeFileSync(outPath, line, "utf8");
} catch {
  // Fallback for local runs without write access to /output.
  writtenPath = "entry.txt";
  writeFileSync(writtenPath, line, "utf8");
}

// Self-check: round-trip the file and validate the gate's length rule.
const readBack = readFileSync(writtenPath, "utf8");
const charCount = [...readBack].length;
if (readBack !== line || charCount < 1 || charCount > 120) {
  throw new Error(`entry.txt self-check failed (${charCount} chars)`);
}
