// The 2027 Chaos Forecast Open — make.fun entry.
// Writes one forecast line, at most 140 characters, of how chaotic the 2027
// economic crisis will be to /output/entry.txt. The judge wants a scene you
// could photograph, a number, and chaos traced to prices, jobs or credit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const TARGET_CHARS = 125;

// Pass 2: the gas-station scene wins on criteria 2-4 (photographable, a
// price, chaos traced to prices and credit); "with" reads cleaner than
// "under", so the sign lands as the punchline in one hearing.
const DRAFTS: string[] = [
  "Sept 2027: an Ohio gas station prices regular at $9.99 a gallon, with a hand-written sign: 'Ask about financing.'",
  "March 2027: the bank's app shows a 3-hour queue to withdraw $200, and the queue is full of the bank's own AI agents.",
  "By June 2027 a dozen eggs costs $14, and the Fed chair is photographed checking the price twice.",
  "2027: mortgage rates hit 11%, and the hottest listing in Phoenix is a Costco parking spot with good Wi-Fi.",
  "2027: the unemployment line is 2 miles long and every person in it is updating LinkedIn to 'Open to Work.'",
];
const PICK = 0;

const line = DRAFTS[PICK];
const chars = [...line].length;
if (chars < 1 || chars > TARGET_CHARS || chars > MAX_CHARS) {
  throw new Error(`forecast is ${chars} chars; aim for at most ${TARGET_CHARS}, gate allows ${MAX_CHARS}`);
}
if (/[\r\n]/.test(line) || line.trim() === "") throw new Error("forecast must be one non-blank line");
if (!/2027/.test(line) || !/\d/.test(line.replace("2027", ""))) throw new Error("forecast needs 2027 and a number");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
