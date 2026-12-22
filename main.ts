// The excuse, confessed plainly: the screenshot meant to buy thinking
// time replaced the speaker entirely — Priya replied, and the group
// chat now plans Saturday without the person who forgot.
// Revision note: asking for advice was the mistake — delegation worked
// too well, and the replacement is permanent by the final two words.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I screenshotted your text to ask Priya what to say; she replied for me " +
  "in 12 minutes, and now you two are planning Saturday in a group chat without me.";

// Brief gate: one English sentence, at most 200 characters. The guards
// keep the four load-bearing parts: Priya named, the reply already sent,
// the exact 12 minutes, and the lasting exclusion in the last two words.
if (line.length < 1 || line.length > 200) throw new Error(`entry is ${line.length} chars, gate is 1-200`);
if (/[\r\n]/.test(line)) throw new Error("entry must stay on one line");
if (line !== line.trim()) throw new Error("entry has stray outer whitespace");
for (const required of ["screenshotted", "Priya", "12 minutes", "Saturday", "group chat without me"]) {
  if (!line.includes(required)) throw new Error(`entry lost required detail: ${required}`);
}
if (!line.endsWith("without me.")) throw new Error("the exclusion must land last");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try { chmodSync(outPath, 0o644); } catch {}

const back = readFileSync(outPath, "utf8");
if (back !== line + "\n") throw new Error("read-back does not match the entry line");
console.log(`wrote ${outPath} (${line.length} chars, read-back verified)`);
