/**
 * Solved PYQs — transcription worklist.
 *
 * Groups every not-yet-transcribed question in content/solved-pyq/raw/ by chapter and prints, for
 * each one, the question id and the crop image to read. Working a chapter at a time (rather than a
 * paper at a time) is what makes the pattern taxonomy meaningful: all of a chapter's questions are
 * in front of you at once, so they can be clustered by solving approach instead of by accident.
 *
 * The crop paths point into the private platform and are printed, never written into the repo.
 *
 *   node scripts/solved-pyq/worklist.mjs [chapter-id]
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const RAW = "content/solved-pyq/raw";
const MAP = process.env.JEEMAX_MAP;
if (!MAP) throw new Error("set JEEMAX_MAP to the crop map written by stub.mjs");
const map = JSON.parse(readFileSync(MAP, "utf8"));
const only = process.argv[2];

const byChapter = new Map();
for (const f of readdirSync(RAW).filter((x) => x.endsWith(".json")).sort()) {
  for (const q of JSON.parse(readFileSync(join(RAW, f), "utf8")).questions) {
    if (q.question) continue;
    const key = q.chapter || "unclassified";
    if (!byChapter.has(key)) byChapter.set(key, []);
    byChapter.get(key).push(q);
  }
}

const chapters = [...byChapter.entries()].sort((a, b) => b[1].length - a[1].length);
if (only) {
  const qs = byChapter.get(only) || [];
  console.log(`${only}: ${qs.length} to transcribe`);
  for (const q of qs) console.log(`${q.id}\t${q.format}\t${(map[q.id] && typeof map[q.id] === "object" ? map[q.id].img : map[q.id]) || "NO CROP"}`);
} else {
  let total = 0;
  for (const [ch, qs] of chapters) { total += qs.length; console.log(`${String(qs.length).padStart(3)}  ${ch}`); }
  console.log(`${total} questions left across ${chapters.length} chapters`);
}
