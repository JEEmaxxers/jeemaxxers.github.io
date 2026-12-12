/** Loaders for the Solved PYQs zone. Reads only the built content/solved-pyq tree, never the raw
 *  transcriptions and never the private platform. Held questions never reach this tree. */
import indexJson from "../../content/solved-pyq/index.json";
import patternsJson from "../../content/solved-pyq/patterns.json";

// exam / subject / chapter / subtopic.json — four levels, so raw/ and the top-level files are excluded
const FILES = import.meta.glob("../../content/solved-pyq/*/*/*/*.json", { eager: true, import: "default" });

export const solvedIndex = indexJson;
export const patterns = patternsJson;

/** Every subtopic page's full record, keyed by "exam/subjectSlug/chapterSlug/subtopicSlug". */
export const SUBTOPICS = Object.values(FILES);
const key = (d) => `${d.exam}/${d.subjectSlug}/${d.chapterSlug}/${d.subtopicSlug}`;
const BY_KEY = Object.fromEntries(SUBTOPICS.map((d) => [key(d), d]));

export const subtopicDoc = (exam, subject, chapter, subtopic) => BY_KEY[`${exam}/${subject}/${chapter}/${subtopic}`];
export const examEntry = (exam) => solvedIndex.exams?.[exam] || null;
export const hasSolved = (exam) => (examEntry(exam)?.count || 0) > 0;
export const solvedTotal = () => Object.values(solvedIndex.exams || {}).reduce((a, e) => a + e.count, 0);

/** Every chapter of one exam that has solved questions, flat, for cross-zone links. */
export function solvedChapters(exam) {
  const e = examEntry(exam);
  if (!e) return [];
  const out = [];
  for (const s of e.subjects)
    for (const u of s.units)
      for (const c of u.chapters)
        out.push({ id: c.id, name: c.name, slug: c.slug, count: c.count, subjectSlug: s.slug, subjectId: s.id });
  return out;
}

/** Subtopics of one exam in reading order, for prev/next links. */
export function orderedSubtopics(exam) {
  const e = examEntry(exam);
  if (!e) return [];
  const out = [];
  for (const s of e.subjects)
    for (const u of s.units)
      for (const c of u.chapters)
        for (const st of c.subtopics)
          out.push({ exam, subjectSlug: s.slug, subjectName: s.name, chapterSlug: c.slug,
                     chapterName: c.name, chapterId: c.id, slug: st.slug, name: st.name, count: st.count });
  return out;
}

export const FORMAT_LABEL = {
  single: "MCQ", multi: "Multi-correct", numerical: "Numerical",
  matrix: "Matrix-match", paragraph: "Paragraph",
};
/** JEE Advanced groups questions by format inside each pattern; the other exams do not. */
export const groupsByFormat = (exam) => exam === "jee-advanced";
export const FORMAT_ORDER = ["single", "multi", "numerical", "matrix", "paragraph"];
