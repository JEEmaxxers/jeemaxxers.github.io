/**
 * The solutions for one chapter, keyed by question id.
 *
 * Split out of the question chunks on purpose: a reader sitting a paper should not pay to download
 * the answers they have not earned yet, and rendered KaTeX is heavy. The simulator fetches this
 * only after a paper is submitted, when it builds the review.
 */
import { SUBTOPICS } from "../../../lib/solved.mjs";
import { markdownToHtml } from "../../../lib/math.mjs";

const chunkKey = (d) => `${d.exam}__${d.subjectSlug}__${d.chapterSlug}`;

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
  const out = {};
  for (const d of props.docs)
    for (const q of d.questions)
      if (q.answer?.kind !== "bonus" && q.answer?.kind !== "unknown")
        out[q.id] = markdownToHtml(q.solution);
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json; charset=utf-8" } });
}
