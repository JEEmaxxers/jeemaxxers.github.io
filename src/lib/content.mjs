/** Loaders for the extracted, already-sanitised content/ tree. Nothing here reads the private source.
 *  Content is imported (not read from disk at runtime) so that it is bundled into the build. */
import taxonomyJson from "../../content/taxonomy.json";
import formulasJson from "../../content/formulas.json";
import effortJson from "../../content/effort.json";
import conceptIndexJson from "../../content/concepts/index.json";
import extractReportJson from "../../content/extract-report.json";
import pyqMain from "../../content/pyq/jee-main.json";
import pyqAdv from "../../content/pyq/jee-advanced.json";
import pyqCet from "../../content/pyq/mht-cet.json";

const BODIES = import.meta.glob("../../content/concepts/*.md", { query: "?raw", import: "default", eager: true });
const bodyByIdFn = () => Object.fromEntries(
  Object.entries(BODIES).map(([path, text]) => [path.split("/").pop().replace(/\.md$/, ""), text]));
const BODY = bodyByIdFn();

export const EXAMS = [
  { slug: "jee-main", tag: "main", name: "JEE Main", long: "JEE Main (NTA)",
    blurb: "Three subjects, 75 questions, 300 marks. Breadth matters more than depth: the paper rewards covering every chapter well enough to be quick." },
  { slug: "jee-advanced", tag: "adv", name: "JEE Advanced", long: "JEE Advanced (IIT)",
    blurb: "Two papers, multi-part question types and negative marking that punishes guessing. Depth and careful reading beat speed." },
  { slug: "mht-cet", tag: "cet", name: "MHT-CET", long: "MHT-CET (PCM)",
    blurb: "No negative marking and a tight clock: accuracy per minute is the whole game, and the Class 11 portion carries real weight." },
];
export const examBySlug = (slug) => EXAMS.find((e) => e.slug === slug);

export const SUBJECTS = [
  { id: "phy", name: "Physics", slug: "physics" },
  { id: "che", name: "Chemistry", slug: "chemistry" },
  { id: "mat", name: "Mathematics", slug: "mathematics" },
];
export const subjectBySlug = (s) => SUBJECTS.find((x) => x.slug === s);
export const subjectById = (id) => SUBJECTS.find((x) => x.id === id);

export const taxonomy = taxonomyJson;
export const formulas = formulasJson;
export const effort = effortJson;
export const conceptIndex = conceptIndexJson;
export const extractReport = extractReportJson;
export const pyq = { "jee-main": pyqMain, "jee-advanced": pyqAdv, "mht-cet": pyqCet };

/* Worked examples written here, for this site.
 *
 * The concept notes come from the private platform, and their worked-example sections are stripped
 * at extract time — those were exam-style questions that do not belong in the public scope. These
 * replace them with problems written from scratch: our own numbers, our own wording, our own
 * solutions. Nothing in this folder is taken from a past paper, a textbook or any coaching
 * material, and the audit checks every published word against the private corpus to prove it.
 *
 * One file per concept page, named after it: original/examples/<concept-id>.md. */
const EXAMPLES = import.meta.glob("../../original/examples/*.md", { query: "?raw", import: "default", eager: true });
const EXAMPLE_BY_ID = Object.fromEntries(
  Object.entries(EXAMPLES).map(([path, text]) => [path.split("/").pop().replace(/\.md$/, ""), text]));

/** Our own worked examples for a concept page, or "" when none are written yet. */
export const conceptExamples = (id) => EXAMPLE_BY_ID[id] ?? "";
export const conceptsWithExamples = () => Object.keys(EXAMPLE_BY_ID).sort();

export const conceptBody = (id) => BODY[id] ?? "";
export const conceptIds = () => Object.keys(BODY).sort();

/** chapter id "phy.kinematics" → url slug "phy-kinematics" (and back) */
export const chapterSlug = (id) => id.replace(/\./g, "-");
export const slugToChapter = (s) => s.replace("-", ".");

/** Flat chapter list with unit/subject, in syllabus order. */
export function allChapters() {
  const out = [];
  for (const s of taxonomy.subjects)
    for (const u of s.units)
      for (const c of u.chapters)
        out.push({ ...c, unit: u.name, subject: s.id, subjectName: s.name });
  return out;
}
const CHAPTERS = allChapters();
export const chapterById = (id) => CHAPTERS.find((c) => c.id === id);

/** Formulas for one chapter under one exam's scope (PLAN §1A). */
export function chapterFormulas(subjectId, chapterId, examTag) {
  const rows = (formulas[subjectId] || {})[chapterId] || [];
  return rows.filter((r) => (r.scope ? r.scope.includes(examTag) : true));
}

/** Chapters that have at least one formula for this exam, grouped by subject → unit. */
export function formulaChaptersFor(examTag) {
  const bySubject = [];
  for (const s of taxonomy.subjects) {
    const units = [];
    for (const u of s.units) {
      const chapters = u.chapters
        .filter((c) => c.exams.includes(examTag))
        .map((c) => ({ ...c, count: chapterFormulas(s.id, c.id, examTag).length }))
        .filter((c) => c.count > 0);
      if (chapters.length) units.push({ name: u.name, chapters });
    }
    if (units.length) bySubject.push({ id: s.id, name: s.name, units });
  }
  return bySubject;
}

/* Which chapters actually have a formula page built for them. The page exists only where the
 * chapter is in that exam's syllabus scope AND has at least one formula scoped to it, so every link
 * to a formula sheet has to ask this rather than "does this chapter have formulas", which is a
 * different question and used to produce dead links. */
const FORMULA_PAGES = new Set();
for (const e of EXAMS)
  for (const s of formulaChaptersFor(e.tag))
    for (const u of s.units)
      for (const c of u.chapters) FORMULA_PAGES.add(`${e.tag}|${c.id}`);
export const hasFormulaPage = (examTag, chapterId) => FORMULA_PAGES.has(`${examTag}|${chapterId}`);

/** A chapter name without its parenthesised subtopic list, for titles and headings. */
export const shortName = (name) => name.replace(/\s*\([^)]*\)\s*$/, "").trim();

/** Concepts available for an exam, grouped by subject. */
export function conceptsFor(examTag) {
  const groups = SUBJECTS.map((s) => ({
    ...s,
    pages: conceptIndex
      .filter((p) => p.exams.includes(examTag) && p.subject === s.id)
      .sort((a, b) => a.title.localeCompare(b.title)),
  })).filter((g) => g.pages.length);
  return groups;
}

/** PYQ chapter rows for an exam, optionally one subject, sorted by share. */
export function weightage(examSlug, subjectId = null) {
  const data = pyq[examSlug];
  const rows = Object.entries(data.chapters)
    .map(([id, c]) => ({
      id, slug: chapterSlug(id),
      name: c.name || chapterById(id)?.name || id,
      unit: c.unit || "",
      subject: id.split(".")[0],
      subjectName: subjectById(id.split(".")[0])?.name || "",
      inSyllabus: c.inSyllabus !== false,
      n: c.n || 0, marks: c.marks || 0,
      share: c.share || 0, marksShare: c.marksShare || 0,
      perPaper: c.perPaper || 0, papers: c.papers || 0,
      byYear: c.byYear || {}, shareByYear: c.shareByYear || {},
      effort: effort[id] ?? null,
    }))
    .filter((r) => (subjectId ? r.subject === subjectId : true))
    .filter((r) => r.n > 0);
  rows.sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  return rows;
}

export const pct = (x) => `${(x * 100).toFixed(1)}%`;
