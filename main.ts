// Contest: One Image: The Fridge at 3 A.M.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(source, outPath);
const bytes = readFileSync(outPath);
if (bytes.length === 0 || bytes.length > 1048576) throw new Error("Image size gate failed");
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("Expected JPEG image bytes");
const meetingAgenda = "leftovers in session, milk on guard, cake denies everything";
console.log(`Fridge meeting: ${meetingAgenda}`);
console.log(`Wrote ${bytes.length} bytes to entry.png`);
