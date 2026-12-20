// One-line sick excuse entry: writes a single line to entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry, I can't come in — I sneezed so hard my soul left my body, saw my inbox, and clocked out permanently.";

if (line.includes("\n") || [...line].length > 160) {
  throw new Error("entry must be a single line of at most 160 characters");
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
console.log(line);
