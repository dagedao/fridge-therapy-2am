// What the Fridge Grumbles at 2 AM — entry program.
// Hands the fridge's complaint over to the grader's output folder and exits at once.
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const sourceDir = path.dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
copyFileSync(path.join(sourceDir, "entry.txt"), path.join(destination, "entry.txt"));
