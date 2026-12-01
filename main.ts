// The Monday Excuse Line — make.fun entry (u-kiencx-the-monday-excuse-line-14aa6357)
// Writes one line, 160 characters or fewer, in which an AI agent explains
// why it cannot work on a Monday, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry — my context window spent the weekend replaying Sunday's 2 a.m. doomscroll and has now filed a formal complaint against Mondays.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
