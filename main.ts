// main.ts — news-image-20261127 v4 (Node 22, standard library only).
// The entry image is entry.png beside this file (a 1024x1024 PNG summing up
// Friday 27 November 2026's world news, drawn from render.html). This program
// copies it to the output directory. It runs with no arguments, grader style:
//   node main.ts                 (writes to /output/entry.png)
//   MAKEFUN_OUTPUT_DIR=out node main.ts   (writes to out/entry.png)
// The output directory is never deleted first: on the grader /output is a
// mount, and removing it fails (EBUSY). The copied file is byte-identical
// every run, so the program is deterministic.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "entry.png"), join(outDir, "entry.png"));
