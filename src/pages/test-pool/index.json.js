/**
 * The simulator's catalogue: one small row per published question.
 *
 * The simulator is a static site with no server, so paper generation happens in the browser. It
 * needs to know what exists before it can draw a paper — chapter, subject, format, marks — but not
 * the questions themselves, which would be megabytes. So this file is the index, and the questions
 * live in /test-pool/c/<exam>__<subject>__<chapter>.json, fetched only for the chapters a paper
 * actually uses.
 *
 * Nothing here is secret: the published pages already carry the same answers in their markup. The
 * rule the audit enforces is about the *visible* UI, which must not give an answer away before the
 * reader has answered.
 */
import { SUBTOPICS } from "../../lib/solved.mjs";
import { weightage } from "../../lib/content.mjs";
import { DEFAULT_MARKING, CET_SUBJECT_MARKS } from "../../lib/exam-format.mjs";

export const chunkKey = (q, d) => `${d.exam}__${d.subjectSlug}__${d.chapterSlug}`;

/** What one question is worth, before any partial credit. */
export function fullMarks(q) {
  if (q.marking_scheme && typeof q.marking_scheme.full === "number") return q.marking_scheme.full;
  if (q.exam === "mht-cet") return CET_SUBJECT_MARKS[q.subject] ?? 1;
  return DEFAULT_MARKING[q.exam]?.full ?? 4;
}

/* Chapters an exam has since dropped from its syllabus. Their old questions stay on their own pages
 * — they were really asked, and the weightage tables count them — but a mock test is a rehearsal for
 * the paper a reader is about to sit, so drawing one of these would waste their time. */
const DROPPED = new Set();
for (const e of ["jee-main", "jee-advanced", "mht-cet"])
  for (const row of weightage(e)) if (!row.inSyllabus) DROPPED.add(`${e}|${row.id}`);

export function catalogue() {
  const rows = [];
  for (const d of SUBTOPICS) {
    for (const q of d.questions) {
      // A dropped question has no right answer, so it can never be scored: keep it out of papers.
      if (q.answer?.kind === "bonus" || q.answer?.kind === "unknown") continue;
      if (DROPPED.has(`${d.exam}|${q.chapter}`)) continue;
      rows.push({
        id: q.id,
        e: d.exam,
        s: q.subject,
        c: q.chapter,
        cn: d.chapterName,
        f: q.format,
        y: q.year,
        m: fullMarks(q),
        k: chunkKey(q, d),
        u: `/${d.exam}/solved-pyq/${d.subjectSlug}/${d.chapterSlug}/${d.subtopicSlug}/#${q.id}`,
      });
    }
  }
  rows.sort((a, b) => a.id.localeCompare(b.id));
  return rows;
}

export async function GET() {
  const rows = catalogue();
  /* Each chapter's weight is its share of the real papers, taken from the same counting the
     weightage pages publish, so a drawn paper has the exam's own shape rather than the pool's. A
     chapter with no share yet still gets a small one, or it could never be drawn at all. */
  const shares = {};
  for (const e of ["jee-main", "jee-advanced", "mht-cet"])
    for (const row of weightage(e)) shares[`${e}|${row.id}`] = row.share || 0;

  const chapters = {};
  for (const r of rows) {
    const key = `${r.e}|${r.c}`;
    chapters[key] ??= { exam: r.e, chapter: r.c, name: r.cn, subject: r.s, count: 0, chunk: r.k,
                        weight: shares[key] || 0.2 };
    chapters[key].count++;
  }
  return new Response(JSON.stringify({
    generated: new Date().toISOString().slice(0, 10),
    questions: rows,
    chapters: Object.values(chapters),
  }), { headers: { "content-type": "application/json; charset=utf-8" } });
}
