import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "entry.txt"),
  "Fitted sheets now support four concurrent corners, up from any three.",
  "utf8",
);
