/**
 * One chapter's questions, rendered once at build time and served as JSON to the simulator.
 *
 * The HTML here is produced by the same KaTeX and markdown pipeline the solved-PYQ pages use, so a
 * question looks identical whether it is read on its chapter page or sat in a timed paper. The
 * answer travels with it because the marking happens in the browser; what the simulator must never
 * do is *show* it before the paper is submitted, and the audit checks that separately.
 *
 * Solutions are NOT here. Rendered KaTeX is bulky — the solutions alone are four times the weight
 * of every question in the pool put together — and nobody reads them until a paper has been
 * submitted, so they are fetched from /test-pool/s/<chunk>.json at that moment instead.
 */
import { SUBTOPICS } from "../../../lib/solved.mjs";
import { markdownToHtml, mathText } from "../../../lib/math.mjs";
import { DEFAULT_MARKING, CET_SUBJECT_MARKS } from "../../../lib/exam-format.mjs";

const chunkKey = (d) => `${d.exam}__${d.subjectSlug}__${d.chapterSlug}`;

function marking(q) {
  const ms = q.marking_scheme;
  if (ms && typeof ms.full === "number" && typeof ms.wrong === "number")
    return { f: ms.full, w: ms.wrong, p: (ms.partial ?? []).map((t) => [t.tier, t.marks]) };
  if (q.exam === "mht-cet") return { f: CET_SUBJECT_MARKS[q.subject] ?? 1, w: 0, p: [] };
  const d = DEFAULT_MARKING[q.exam] ?? DEFAULT_MARKING["jee-main"];
  return { f: d.full, w: d.wrong, p: d.partial };
}

/** The answer in the shape the runner's checker wants: a mode plus what counts as right. */
function answer(q) {
  const kind = q.answer?.kind;
  const hasOptions = (q.options?.length || 0) > 0;
  const mode =
    kind === "option" && hasOptions && q.format !== "multi" && q.format !== "matrix" ? "single"
    : kind === "options" || (kind === "option" && hasOptions) ? "multi"
    : kind === "value" ? "value"
    : "none";
  const alts = q.accepted_answers ?? [];
  const accept =
    mode === "multi" ? (alts.length ? alts.map((a) => (a.kind === "options" ? a.indices : [a.index]))
                                    : [kind === "options" ? q.answer.indices : [q.answer.index]])
    : mode === "single" ? (alts.length ? alts.map((a) => a.index) : [q.answer.index])
    : mode === "value" ? (alts.length ? alts.map((a) => a.value) : [q.answer.value])
    : [];
  return { mode, accept, tol: q.answer?.tolerance ?? null, text: q.answer?.text ?? "" };
}

export function getStaticPaths() {
  const byChunk = new Map();
  for (const d of SUBTOPICS) {
    const key = chunkKey(d);
    if (!byChunk.has(key)) byChunk.set(key, []);
    byChunk.get(key).push(d);
  }
  return [...byChunk.entries()].map(([chunk, docs]) => ({ params: { chunk }, props: { docs } }));
}

export async function GET({ props }) {
  const out = [];
  for (const d of props.docs) {
    for (const q of d.questions) {
      if (q.answer?.kind === "bonus" || q.answer?.kind === "unknown") continue;
      out.push({
        id: q.id,
        exam: d.exam, subject: q.subject, chapter: q.chapter, chapterName: d.chapterName,
        subtopic: d.subtopicName, pattern: q.pattern_id,
        year: q.year, sitting: q.sitting, qno: q.qno, format: q.format,
        html: markdownToHtml(q.question),
        svg: q.svg ?? null,
        options: (q.options ?? []).map((o) => mathText(o)),
        optionSvgs: q.option_svgs ?? null,
        answer: answer(q),
        marking: marking(q),
        url: `/${d.exam}/solved-pyq/${d.subjectSlug}/${d.chapterSlug}/${d.subtopicSlug}/#${q.id}`,
      });
    }
  }
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json; charset=utf-8" } });
}
