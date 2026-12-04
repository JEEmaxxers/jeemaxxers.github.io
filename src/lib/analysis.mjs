/** Derived read-outs over the chapter aggregates. All numbers come from the extracted counts. */
import { SUBJECTS } from "./content.mjs";

export const subjectSplit = (rows) =>
  SUBJECTS.map((s) => ({ name: s.name, value: rows.filter((r) => r.subject === s.id).reduce((a, r) => a + r.n, 0) }))
    .filter((x) => x.value > 0);

/** Share of all questions held by the top n chapters. */
export function cumulative(rows, n) {
  const total = rows.reduce((a, r) => a + r.n, 0) || 1;
  return rows.slice(0, n).reduce((a, r) => a + r.n, 0) / total;
}

/** How many chapters it takes to cover a given share of the paper. */
export function chaptersToCover(rows, target = 0.5) {
  const total = rows.reduce((a, r) => a + r.n, 0) || 1;
  let acc = 0;
  for (let i = 0; i < rows.length; i++) {
    acc += rows[i].n;
    if (acc / total >= target) return i + 1;
  }
  return rows.length;
}

/** Chapters whose share rose or fell between the earlier years and the recent ones. */
export function movers(rows, years, recentYears, { min = 4, limit = 5 } = {}) {
  if (!recentYears?.length || years.length < 3) return null;
  const early = years.filter((y) => !recentYears.includes(y));
  if (!early.length) return null;
  const mean = (r, ys) => ys.reduce((a, y) => a + (r.shareByYear?.[y] ?? 0), 0) / ys.length;
  const scored = rows
    .filter((r) => r.n >= min && r.inSyllabus)
    .map((r) => ({ ...r, early: mean(r, early), recent: mean(r, recentYears) }))
    .map((r) => ({ ...r, delta: r.recent - r.early }))
    .filter((r) => Math.abs(r.delta) > 0.004);
  const rising = [...scored].sort((a, b) => b.delta - a.delta).slice(0, limit).filter((r) => r.delta > 0);
  const falling = [...scored].sort((a, b) => a.delta - b.delta).slice(0, limit).filter((r) => r.delta < 0);
  return { rising, falling, early, recent: recentYears };
}

/** Chapters that pay well for the time they take (high share, effort 1–2). */
export function quickWins(rows, limit = 6) {
  return rows
    .filter((r) => r.inSyllabus && r.effort !== null && r.effort <= 2 && r.n > 0)
    .sort((a, b) => b.n / (a.effort || 1) - a.n / (b.effort || 1) || b.n - a.n)
    .slice(0, limit);
}

/** Aggregate the per-scheme rows into one line per question type. */
export function composition(rowsIn) {
  const NAMES = { mcq: "Single-correct MCQ", msq: "Multiple-correct (MSQ)", num: "Numerical answer", int: "Integer answer" };
  const out = new Map();
  for (const r of rowsIn) {
    const k = r.type;
    const cur = out.get(k) || { type: k, name: NAMES[k] || k.toUpperCase(), n: 0, negative: false };
    cur.n += r.n;
    if (r.wrong < 0) cur.negative = true;
    out.set(k, cur);
  }
  const total = [...out.values()].reduce((a, r) => a + r.n, 0) || 1;
  return [...out.values()].sort((a, b) => b.n - a.n).map((r) => ({ ...r, share: r.n / total }));
}
