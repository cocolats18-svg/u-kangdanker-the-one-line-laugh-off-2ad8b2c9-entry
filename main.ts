import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const line = "My smart fridge filed for custody of the leftovers, claiming I'm an unfit snacker.";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
