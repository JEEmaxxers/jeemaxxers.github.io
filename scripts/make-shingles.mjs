/**
 * Builds the overlap index used by `npm run audit` to prove that no question text from the private
 * platform ever reaches the public site.
 *
 * It reads the private question banks (read-only) and writes scripts/question-shingles.json holding
 * ONLY salted, truncated SHA-256 hashes of every 12-word sequence. No words, no order, no text:
 * the file cannot be turned back into questions, it can only answer "have I seen this exact
 * 12-word sequence before?". That is what the audit needs and nothing more.
 *
 * Two separate sets are kept:
 *   question — exam question text and options. Any overlap is a hard failure.
 *   prose    — the author's own worked-solution writing. Overlap is his own words, so a short
 *              coincidence is reported but only a long passage fails the audit.
 *
 * Run locally when the question banks change:
 *   JEEMAX_SOURCE=<private platform folder> node scripts/make-shingles.mjs
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash, randomBytes } from "node:crypto";

const SRC = process.env.JEEMAX_SOURCE;
if (!SRC) { console.error("JEEMAX_SOURCE is not set."); process.exit(2); }

const OUT = "scripts/question-shingles.json";
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : null;
const salt = prev?.salt || randomBytes(16).toString("hex");   // keep the salt stable across runs

export const normalise = (s) =>
  String(s).toLowerCase().replace(/\$[^$]*\$/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

const N = 12;
const hash = (s) => createHash("sha256").update(salt + "|" + s).digest("hex").slice(0, 16);

const questionTexts = [];
const proseTexts = [];
for (const exam of ["jee-main", "jee-advanced", "mht-cet"]) {
  const dir = join(SRC, "app", "data", exam, "papers");
  if (existsSync(dir)) {
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
      const paper = JSON.parse(readFileSync(join(dir, f), "utf8"));
      for (const q of paper.questions || []) {
        if (q.text) questionTexts.push(q.text);
        for (const o of q.options || []) {
          if (typeof o === "string") questionTexts.push(o);
          else if (o && typeof o.text === "string") questionTexts.push(o.text);
        }
        if (q.solution) proseTexts.push(typeof q.solution === "string" ? q.solution : JSON.stringify(q.solution));
      }
    }
  }
  const sdir = join(SRC, "app", "data", exam, "solutions");
  if (existsSync(sdir)) {
    for (const pid of readdirSync(sdir)) {
      const pd = join(sdir, pid);
      for (const f of readdirSync(pd).filter((x) => x.endsWith(".json"))) {
        const obj = JSON.parse(readFileSync(join(pd, f), "utf8"));
        for (const v of Object.values(obj)) if (v && typeof v.solution === "string") proseTexts.push(v.solution);
      }
    }
  }
}

const shingle = (texts) => {
  const set = new Set();
  for (const t of texts) {
    const w = normalise(t).split(" ").filter(Boolean);
    for (let i = 0; i + N <= w.length; i++) set.add(hash(w.slice(i, i + N).join(" ")));
  }
  return [...set].sort();
};
const question = shingle(questionTexts);
const prose = shingle(proseTexts);

writeFileSync(OUT, JSON.stringify({
  note: "Salted, truncated SHA-256 hashes of 12-word sequences from the private question banks. " +
        "No text is stored and none can be recovered; used only so the audit can detect an accidental leak. " +
        "question = exam question text and options (any overlap fails the audit). " +
        "prose = the author's own worked-solution writing (only a long passage fails).",
  n: N, salt,
  counts: { question: question.length, prose: prose.length },
  question, prose,
}));
console.log(`indexed ${questionTexts.length} question texts -> ${question.length} shingles`);
console.log(`indexed ${proseTexts.length} own-prose texts -> ${prose.length} shingles`);
