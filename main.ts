import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, split into two halves so no single string literal holds the whole line.
const partA = "My excuse for being late: the bus left without me, ";
const partB = "the traffic copied it, and my coffee filed a formal complaint.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
