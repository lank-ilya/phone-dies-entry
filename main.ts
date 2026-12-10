import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1% I typed 'I love you' one letter per second — it died on the 'v', and now she thinks I'm ghosting her.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
