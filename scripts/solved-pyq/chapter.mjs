/**
 * Prints everything needed to transcribe one chapter: each remaining question's id, format, crop
 * image path, the official key, and our own earlier working for it. Reads the scratch map written by
 * stub.mjs, which lives outside the repository because it names private files.
 *
 *   node scripts/solved-pyq/chapter.mjs mat.definite-integration
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const RAW = "content/solved-pyq/raw";
const map = JSON.parse(readFileSync(process.env.JEEMAX_MAP, "utf8"));
const chapter = process.argv[2];
const limit = Number(process.argv[3] || 0);
if (!chapter) throw new Error("usage: node scripts/solved-pyq/chapter.mjs <chapter-id> [limit]");

let shown = 0;
for (const f of readdirSync(RAW).filter((x) => x.endsWith(".json")).sort()) {
  for (const q of JSON.parse(readFileSync(join(RAW, f), "utf8")).questions) {
    if (q.chapter !== chapter || q.question) continue;
    if (limit && shown >= limit) continue;
    const m = map[q.id] || {};
    shown++;
    console.log(`### ${q.id}  [${q.format}]  ${q.sitting}`);
    console.log(`CROP  ${m.img || "none"}`);
    console.log(`KEY   ${JSON.stringify(m.key)}`);
    console.log(`DRAFT ${(m.draft || "(none)").split("\n").join(" | ")}`);
    console.log("");
  }
}
console.log(`${shown} question(s) listed for ${chapter}`);
