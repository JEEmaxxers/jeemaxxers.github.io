/**
 * Content extractor — private platform → public content/.
 *
 * Reads ONLY the allowlisted paths in PLAN.md section 1 and writes clean, publishable JSON/markdown
 * into content/. Every other field is dropped. Nothing is ever written back to the source.
 *
 * Usage:  JEEMAX_SOURCE=<path to the private platform folder> npm run extract
 * The source path is read from the environment on purpose so that no local path is stored in this repo.
 * content/ is committed, so CI builds without needing the private source at all.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const SRC = process.env.JEEMAX_SOURCE;
if (!SRC) {
  console.error("JEEMAX_SOURCE is not set. Point it at the private platform folder (the one holding app/data).");
  process.exit(2);
}
const OUT = resolve("content");
const DATA = join(SRC, "app", "data");

/* ---------- the allowlist, enforced ---------------------------------------------------------- */
const ALLOWED = [
  "app/data/taxonomy.json",
  "app/data/chapter-effort.json",
  "app/data/formulas/phy.txt",
  "app/data/formulas/che.txt",
  "app/data/formulas/mat.txt",
  "app/data/concepts/index.json",
  "app/data/concepts/pages/",
  "app/data/jee-main/pyq.json",
  "app/data/jee-advanced/pyq.json",
  "app/data/mht-cet/pyq.json",
];
function read(rel) {
  if (!ALLOWED.some((a) => (a.endsWith("/") ? rel.startsWith(a) : rel === a)))
    throw new Error(`refusing to read a path that is not allowlisted: ${rel}`);
  return readFileSync(join(SRC, rel), "utf8");
}

/* ---------- content guards ------------------------------------------------------------------- */
// Anything that would mean a block carries question content rather than my own explanation.
// Applied to prose. SVG blocks are the author's own diagrams and are checked separately (checkSvg),
// because SVG path data is full of "Q210"-style Bezier commands that are not question citations.
const BANNED = [
  { name: "markdown image", re: /!\[[^\]]*\]\([^)]*\)/ },
  { name: "html image", re: /<img\b/i },
  { name: "raster or pdf file reference", re: /\.(png|jpe?g|gif|webp|pdf)\b/i },
  { name: "crop/img directory reference", re: /\/(img|crops?|pages)\//i },
  { name: "paper id", re: /\b(jm|ja|cet)-(19|20)\d{2}[a-z0-9-]*/i },
  { name: "question citation", re: /\bQ\.?\s?\d{1,3}\b/ },          // "Q.50", "Q 50", "Q50" — case-sensitive
  { name: "question citation (words)", re: /\bquestion\s+\d{1,3}\b/i },
  { name: "answer key reference", re: /answer\s+key|official\s+key|\bkey\s+pdf\b/i },
  { name: "option list", re: /^\s*\((?:A|B|C|D|1|2|3|4)\)\s/m },
];
// An inline <svg> the author drew: no external references allowed, and its visible text must pass
// the same prose rules.
const SVG_BANNED = [
  { name: "svg external image", re: /<image\b|xlink:href|\bhref\s*=/i },
  { name: "raster or pdf file reference", re: /\.(png|jpe?g|gif|webp|pdf)\b/i },
];
function svgIssue(block) {
  for (const b of SVG_BANNED) if (b.re.test(block)) return b.name;
  const text = [...block.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)].map((m) => m[1]).join(" ");
  for (const b of BANNED) if (b.re.test(text)) return `svg label: ${b.name}`;
  return null;
}
const isSvg = (block) => /^\s*<svg\b/i.test(block.trim());

const stripped = [];     // blocks removed from otherwise-clean pages
const excluded = [];     // whole pages dropped

mkdirSync(OUT, { recursive: true });
rmSync(join(OUT, "concepts"), { recursive: true, force: true });
mkdirSync(join(OUT, "concepts"), { recursive: true });
mkdirSync(join(OUT, "pyq"), { recursive: true });

/* ---------- B. taxonomy ------------------------------------------------------------------------ */
const taxRaw = JSON.parse(read("app/data/taxonomy.json"));
const taxonomy = {
  subjects: taxRaw.subjects.map((s) => ({
    id: s.id,
    name: s.name,
    units: s.units.map((u) => ({
      name: u.name,
      chapters: u.chapters.map((c) => ({ id: c.id, name: c.name, exams: c.exams })),
    })),
  })),
};
const chapterName = new Map();
const chapterExams = new Map();
for (const s of taxonomy.subjects)
  for (const u of s.units)
    for (const c of u.chapters) { chapterName.set(c.id, c.name); chapterExams.set(c.id, c.exams); }
writeFileSync(join(OUT, "taxonomy.json"), JSON.stringify(taxonomy));

/* ---------- H. effort --------------------------------------------------------------------------- */
const effortRaw = JSON.parse(read("app/data/chapter-effort.json"));
const effortSrc = effortRaw.effort ?? effortRaw.chapters ?? effortRaw;
const effort = {};
for (const [k, v] of Object.entries(effortSrc)) {
  if (k === "note" || k === "legend") continue;
  const n = typeof v === "number" ? v : v?.effort;
  if (typeof n === "number") effort[k] = n;
}
writeFileSync(join(OUT, "effort.json"), JSON.stringify(effort));

/* ---------- A. formulas -------------------------------------------------------------------------- */
// Line format: formula ;; symbols ;; note ;; @main adv cet   ("#" chapter id, "##" sub-heading, "//" comment)
function parseFormulas(src) {
  const chapters = {};
  let ch = null, sub = "";
  for (const raw of src.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    if (line.startsWith("## ")) { sub = line.slice(3).trim(); continue; }
    if (line.startsWith("# ")) { ch = line.slice(2).trim(); sub = ""; chapters[ch] ||= []; continue; }
    if (!ch) continue;
    const parts = line.split(/\s*;;\s*/);
    let scope = null;
    if (parts.length && parts[parts.length - 1].startsWith("@")) scope = parts.pop().slice(1).split(/\s+/);
    chapters[ch].push({ sub, f: parts[0] || "", vars: parts[1] || "", note: parts[2] || "", scope });
  }
  return chapters;
}
const formulas = {};
let formulaCount = 0;
for (const subj of ["phy", "che", "mat"]) {
  formulas[subj] = parseFormulas(read(`app/data/formulas/${subj}.txt`));
  for (const list of Object.values(formulas[subj])) formulaCount += list.length;
}
// A formula sheet must never contain prose that looks like a question.
for (const [subj, chs] of Object.entries(formulas))
  for (const [ch, list] of Object.entries(chs))
    for (const row of list)
      for (const b of BANNED)
        if (b.re.test(row.note) || b.re.test(row.vars))
          throw new Error(`formula note in ${subj}/${ch} matched "${b.name}" — check the source`);
writeFileSync(join(OUT, "formulas.json"), JSON.stringify(formulas));

/* ---------- C + D. concepts ------------------------------------------------------------------------ */
const idxRaw = JSON.parse(read("app/data/concepts/index.json"));
const byId = new Map(idxRaw.pages.map((p) => [p.id, p]));
const conceptIndex = [];
for (const file of readdirSync(join(DATA, "concepts", "pages")).filter((f) => f.endsWith(".md")).sort()) {
  const id = file.replace(/\.md$/, "");
  const raw = read(`app/data/concepts/pages/${file}`);
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw);
  if (!m) { excluded.push({ id, why: "no front matter" }); continue; }
  const fm = Object.fromEntries(
    m[1].split(/\r?\n/).map((l) => { const i = l.indexOf(":"); return i < 0 ? null : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
      .filter(Boolean));
  let body = m[2];

  // Rule 4, first cut: every concept page ends with a "## Worked examples" section of exam-style
  // "**Q.** / **Solution.**" pairs. Some of those restate a real past question (with the numbers
  // changed), and a solution is question-derived material either way, so the whole section goes —
  // heading included — on every page. It is always the last section, so this is a clean separation
  // and the teaching prose above it survives.
  {
    const cut = /\n##\s+Worked examples[\s\S]*?(?=\n##\s(?!#)|$)/i;
    const hit = cut.exec(body);
    if (hit) {
      stripped.push({ id, why: "worked-examples section (exam-style questions and solutions)", chars: hit[0].length });
      body = body.replace(cut, "\n");
    }
    if (/\*\*Q\.\*\*|\*\*Solution\.\*\*/.test(body)) {
      excluded.push({ id, why: "question/solution markers remain outside the worked-examples section" });
      continue;
    }
  }

  // Rule 4, second net: drop any remaining block that carries question content; drop the page if that
  // cannot be done cleanly.
  const blocks = body.split(/\r?\n\r?\n/);
  const kept = [];
  for (const block of blocks) {
    const hit = isSvg(block) ? svgIssue(block) : BANNED.find((b) => b.re.test(block))?.name;
    if (hit) { stripped.push({ id, why: hit, chars: block.length }); continue; }
    kept.push(block);
  }
  body = kept.join("\n\n").trim();
  if (!body || kept.length < blocks.length / 2) {
    excluded.push({ id, why: "too much of the page carried question content" });
    continue;
  }
  const meta = byId.get(id) || {};
  const chapter = (fm.chapter || meta.chapter || "").trim();
  const exams = meta.exams || chapterExams.get(chapter) || [];
  conceptIndex.push({
    id,
    title: (fm.title || meta.title || id).trim(),
    chapter,
    chapterName: chapterName.get(chapter) || "",
    subject: chapter.split(".")[0] || "",
    exams,
    summary: (fm.summary || meta.summary || "").trim(),
  });
  writeFileSync(join(OUT, "concepts", `${id}.md`), body + "\n");
}
writeFileSync(join(OUT, "concepts", "index.json"), JSON.stringify(conceptIndex));

/* ---------- E + F + G. PYQ aggregates ------------------------------------------------------------- */
const EXAMS = [
  { slug: "jee-main", src: "jee-main", tag: "main", name: "JEE Main" },
  { slug: "jee-advanced", src: "jee-advanced", tag: "adv", name: "JEE Advanced" },
  { slug: "mht-cet", src: "mht-cet", tag: "cet", name: "MHT-CET" },
];
const CHAPTER_FIELDS = ["name", "unit", "subject", "inSyllabus", "n", "marks", "share", "marksShare",
  "perPaper", "papers", "byYear", "shareByYear"];
const pyqSummary = {};
for (const ex of EXAMS) {
  const raw = JSON.parse(read(`app/data/${ex.src}/pyq.json`));
  const chapters = {};
  for (const [id, c] of Object.entries(raw.chapters)) {
    const out = {};
    for (const f of CHAPTER_FIELDS) if (c[f] !== undefined) out[f] = c[f];
    chapters[id] = out;                                  // every other field is dropped
  }
  const clean = {
    exam: ex.slug,
    name: ex.name,
    years: raw.years,
    recentYears: raw.recentYears,
    paperCount: Array.isArray(raw.papers) ? raw.papers.length : 0,   // a count only, never ids or titles
    questionCount: raw.totals?.questions ?? 0,
    composition: (raw.schemes || []).map((s) => ({ type: s.type, marks: s.correct, wrong: s.wrong, n: s.n })),
    chapters,
  };
  writeFileSync(join(OUT, "pyq", `${ex.slug}.json`), JSON.stringify(clean));
  pyqSummary[ex.slug] = { chapters: Object.keys(chapters).length, questions: clean.questionCount, papers: clean.paperCount };
}

/* ---------- report ------------------------------------------------------------------------------- */
const report = {
  generated: new Date().toISOString().slice(0, 10),
  formulas: formulaCount,
  formulaChapters: Object.values(formulas).reduce((a, c) => a + Object.keys(c).length, 0),
  conceptPages: conceptIndex.length,
  conceptPagesExcluded: excluded,
  conceptBlocksStripped: stripped,
  pyq: pyqSummary,
};
writeFileSync(join(OUT, "extract-report.json"), JSON.stringify(report, null, 2));
console.log(`formulas      ${formulaCount} in ${report.formulaChapters} chapters`);
console.log(`concepts      ${conceptIndex.length} pages (${excluded.length} excluded, ${stripped.length} blocks stripped)`);
for (const [k, v] of Object.entries(pyqSummary)) console.log(`pyq ${k.padEnd(13)} ${v.chapters} chapters, ${v.questions} questions, ${v.papers} papers`);
