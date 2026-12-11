/**
 * Solved PYQs — stage 3: turn the raw transcriptions into the published tree.
 *
 * Reads   content/solved-pyq/raw/*.json      (one file per sitting, hand-transcribed)
 *         content/solved-pyq/subtopics.json  (subtopic id → display name)
 *         content/solved-pyq/patterns.json   (subtopic id → [{ id, name, approach_note }])
 * Writes  content/solved-pyq/<exam>/<subject>/<chapter>/<subtopic>.json
 *         content/solved-pyq/index.json      (nav counts for every zone page)
 *
 * Held questions are dropped here, so nothing held can reach a page even by mistake. The build
 * refuses to run if a published question is missing a field, or points at a pattern that does not
 * exist: a broken record stops the batch rather than shipping half a question.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = "content/solved-pyq";
const RAW = join(ROOT, "raw");
const EXAM_NAME = { "jee-main": "JEE Main", "jee-advanced": "JEE Advanced", "mht-cet": "MHT-CET" };
const SUBJECTS = [
  { id: "phy", name: "Physics", slug: "physics" },
  { id: "che", name: "Chemistry", slug: "chemistry" },
  { id: "mat", name: "Mathematics", slug: "mathematics" },
];
const chapterSlug = (id) => id.replace(/\./g, "-");
const subtopicSlug = (id) => id.split(".").slice(2).join("-") || id.replace(/\./g, "-");
// Inside a subject folder the subject prefix is redundant: "phy.ray-optics" is served as "ray-optics".
const zoneChapterSlug = (id) => id.split(".").slice(1).join("-");

const taxonomy = JSON.parse(readFileSync("content/taxonomy.json", "utf8"));
const CH = new Map();
for (const s of taxonomy.subjects)
  for (const u of s.units)
    for (const c of u.chapters) CH.set(c.id, { name: c.name, unit: u.name, subject: s.id });

const subtopicNames = JSON.parse(readFileSync(join(ROOT, "subtopics.json"), "utf8"));
const patterns = JSON.parse(readFileSync(join(ROOT, "patterns.json"), "utf8"));

// The one wording allowed to stand in for an option the source paper did not print.
const PLACEHOLDER = (n) => `Option (${n}) is unreadable in the official question paper.`;

const problems = [];
const all = [];
for (const f of readdirSync(RAW).filter((x) => x.endsWith(".json")).sort()) {
  const doc = JSON.parse(readFileSync(join(RAW, f), "utf8"));
  for (const q of doc.questions) all.push({ ...q, paper: doc.paper });
}

const published = all.filter((q) => q.status === "published");
const held = all.filter((q) => q.status === "held" && q.question);
const untouched = all.filter((q) => !q.question);

/* ---------- validation ------------------------------------------------------------------------- */
for (const q of published) {
  const where = `${q.id}`;
  if (!q.question?.trim()) problems.push(`${where}: published with no question text`);
  if (!q.solution?.trim()) problems.push(`${where}: published with no solution`);
  if (!q.answer?.text?.toString().trim()) problems.push(`${where}: published with no answer`);
  if (!["official", "derived"].includes(q.answer_source)) problems.push(`${where}: answer_source must be official or derived`);
  if (!q.chapter || !CH.has(q.chapter)) problems.push(`${where}: unknown chapter ${q.chapter}`);
  if (!q.subtopic) problems.push(`${where}: no subtopic`);
  else {
    if (!subtopicNames[q.subtopic]) problems.push(`${where}: subtopic ${q.subtopic} has no display name`);
    if (!q.subtopic.startsWith(q.chapter + ".")) problems.push(`${where}: subtopic ${q.subtopic} does not belong to chapter ${q.chapter}`);
    const list = patterns[q.subtopic];
    if (!list) problems.push(`${where}: subtopic ${q.subtopic} is not in patterns.json`);
    else if (!list.some((p) => p.id === q.pattern_id)) problems.push(`${where}: pattern ${q.pattern_id} is not defined for ${q.subtopic}`);
  }
  if (q.format === "single" && (q.options?.length || 0) < 2) problems.push(`${where}: single-correct with fewer than two options`);
  for (const g of [q.svg, ...(q.option_svgs ?? [])])
    if (g && /<image\b|base64/i.test(g)) problems.push(`${where}: svg embeds a raster image`);
  if (q.option_svgs && q.option_svgs.length !== (q.options?.length || 0))
    problems.push(`${where}: option_svgs does not line up with the options`);

  /* Marking scheme. Every JEE Advanced paper marks its sections differently — the negative on a
   * multi-correct question is −2 in 2022–2025 and −1 in 2026, and a numerical section runs +3 or +4
   * with or without a negative — so a published Advanced question that can be partially or
   * negatively marked must carry its own paper's scheme. */
  if (q.exam === "jee-advanced" && ["multi", "numerical"].includes(q.format)) {
    const ms = q.marking_scheme;
    if (!ms) problems.push(`${where}: Advanced ${q.format} question with no marking scheme attached`);
    else {
      if (typeof ms.full !== "number") problems.push(`${where}: marking scheme has no full marks`);
      if (typeof ms.wrong !== "number") problems.push(`${where}: marking scheme has no negative marks`);
      if (q.format === "multi" && (ms.partial ?? []).length !== 3)
        problems.push(`${where}: multi-correct question whose scheme lists ${(ms.partial ?? []).length} partial-credit tiers`);
      for (const t of ms.partial ?? [])
        if (typeof t.marks !== "number") problems.push(`${where}: a partial-credit tier has no marks`);
    }
  }

  /* Source defects. A question whose source paper failed to print one option may still be published,
   * but only as an honest placeholder, and only when that option is not the answer: otherwise the
   * reader would be asked to pick an option whose text nobody can read. Both directions are checked,
   * so neither the placeholder nor the flag can be left behind on its own. */
  const ph = (q.options ?? []).map((o, i) => (o === PLACEHOLDER(i + 1) ? i : -1)).filter((i) => i >= 0);
  if (q.source_defect !== undefined && !ph.includes(q.source_defect - 1))
    problems.push(`${where}: source_defect names option ${q.source_defect}, which does not carry the placeholder sentence`);
  if (ph.length > 1) problems.push(`${where}: more than one option is a placeholder`);
  for (const i of ph) {
    if (q.source_defect !== i + 1)
      problems.push(`${where}: option ${i + 1} is a placeholder but source_defect does not name it`);
    if (q.answer?.kind === "option" && q.answer.index === i)
      problems.push(`${where}: the keyed answer is the placeholder option ${i + 1}`);
    if (q.answer?.kind === "options" && q.answer.indices.includes(i))
      problems.push(`${where}: the keyed answer includes the placeholder option ${i + 1}`);
  }
  if (/unreadable in the official question paper/.test(q.options?.join(" ") ?? "") && !ph.length)
    problems.push(`${where}: an option claims a source defect but does not use the exact placeholder sentence`);

  /* Some official keys accept more than one answer. Those questions are published with the whole
   * accepted set, the checker treats any of them as right, and the card names them. The published
   * answer is our own derivation, and it has to be one of the accepted ones. */
  if (q.accepted_answers !== undefined && q.accepted_answers !== null) {
    const alts = q.accepted_answers;
    const n = q.options?.length || 0;
    if (!Array.isArray(alts) || alts.length < 2)
      problems.push(`${where}: accepted_answers must list at least two answers`);
    else {
      for (const a of alts) {
        const label = JSON.stringify(a);
        if (!["option", "options", "value"].includes(a?.kind))
          problems.push(`${where}: accepted answer of unusable kind ${label}`);
        else if (a.kind === "option" && !(Number.isInteger(a.index) && a.index >= 0 && a.index < n))
          problems.push(`${where}: accepted answer names option ${a.index + 1}, which this question does not have`);
        else if (a.kind === "options" &&
                 !(a.indices?.length && a.indices.every((i) => Number.isInteger(i) && i >= 0 && i < n)))
          problems.push(`${where}: accepted answer names options this question does not have: ${label}`);
        else if (a.kind === "value" && typeof a.value !== "number")
          problems.push(`${where}: accepted answer has no numeric value: ${label}`);
        if (!a?.text?.toString().trim()) problems.push(`${where}: accepted answer with no text: ${label}`);
        // An unreadable option can no more be an accepted answer than it can be the keyed one.
        for (const i of ph) {
          if (a?.kind === "option" && a.index === i)
            problems.push(`${where}: accepted answer is the placeholder option ${i + 1}`);
          if (a?.kind === "options" && a.indices?.includes(i))
            problems.push(`${where}: accepted answer includes the placeholder option ${i + 1}`);
        }
      }
      const same = (a, b) =>
        a?.kind === b?.kind &&
        (a.kind === "value" ? a.value === b.value
         : a.kind === "options" ? String(a.indices) === String(b.indices)
         : a.kind === "option" ? a.index === b.index : false);
      if (!alts.some((a) => same(a, q.answer)))
        problems.push(`${where}: the published answer is not one of the accepted answers`);
    }
    if (q.answer?.kind === "bonus")
      problems.push(`${where}: a bonus question cannot also carry accepted answers`);
  }

  /* A question the board dropped. It is published for its chemistry or physics, with no verdict:
   * the card says so, and the checker only reveals the solution. */
  if (q.answer?.kind === "bonus" && q.answer.text !== "Bonus — marks awarded to all candidates")
    problems.push(`${where}: a bonus question must carry the fixed bonus answer text`);
}
if (problems.length) {
  console.error(`solved-pyq build failed — ${problems.length} problem(s):`);
  for (const p of problems.slice(0, 40)) console.error("  " + p);
  process.exit(1);
}

/* ---------- group ------------------------------------------------------------------------------ */
// exam → subject → chapter → subtopic → questions
const tree = new Map();
for (const q of published) {
  const key = [q.exam, q.subject, q.chapter, q.subtopic];
  let node = tree;
  for (let i = 0; i < key.length; i++) {
    if (!node.has(key[i])) node.set(key[i], i === key.length - 1 ? [] : new Map());
    node = node.get(key[i]);
  }
  node.push(q);
}

for (const exam of tree.keys()) {
  const dir = join(ROOT, exam);
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true });
}

const index = { generated: new Date().toISOString().slice(0, 10), exams: {} };

for (const [exam, subjects] of tree) {
  const examEntry = { name: EXAM_NAME[exam] || exam, count: 0, years: new Set(), subjects: [] };
  for (const s of SUBJECTS) {
    const chapters = subjects.get(s.id);
    if (!chapters) continue;
    const units = new Map();
    let subjectCount = 0;
    for (const [chapterId, subtopics] of chapters) {
      const meta = CH.get(chapterId);
      const stList = [];
      let chapterCount = 0;
      for (const [subtopicId, qs] of subtopics) {
        qs.sort((a, b) => b.year - a.year || a.date.localeCompare(b.date) || a.qno - b.qno);
        const defined = patterns[subtopicId];
        const used = defined
          .map((p) => ({ ...p, count: qs.filter((q) => q.pattern_id === p.id).length }))
          .filter((p) => p.count > 0);
        const slug = subtopicSlug(subtopicId);
        const file = join(ROOT, exam, s.slug, zoneChapterSlug(chapterId), `${slug}.json`);
        mkdirSync(join(ROOT, exam, s.slug, zoneChapterSlug(chapterId)), { recursive: true });
        writeFileSync(file, JSON.stringify({
          exam, examName: EXAM_NAME[exam] || exam,
          subject: s.id, subjectName: s.name, subjectSlug: s.slug,
          chapter: chapterId, chapterSlug: zoneChapterSlug(chapterId), chapterFullSlug: chapterSlug(chapterId),
          chapterName: meta.name, unit: meta.unit,
          subtopic: subtopicId, subtopicSlug: slug, subtopicName: subtopicNames[subtopicId],
          patterns: used,
          years: [...new Set(qs.map((q) => q.year))].sort((a, b) => b - a),
          formats: [...new Set(qs.map((q) => q.format))],
          count: qs.length,
          questions: qs.map(({ paper, chapter_source, ...q }) => q),
        }, null, 1) + "\n");
        stList.push({ id: subtopicId, slug, name: subtopicNames[subtopicId], count: qs.length,
                      patterns: used.map((p) => ({ id: p.id, name: p.name, count: p.count })) });
        chapterCount += qs.length;
        for (const q of qs) examEntry.years.add(q.year);
      }
      stList.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
      if (!units.has(meta.unit)) units.set(meta.unit, []);
      units.get(meta.unit).push({ id: chapterId, slug: zoneChapterSlug(chapterId), fullSlug: chapterSlug(chapterId), name: meta.name,
                                  count: chapterCount, subtopics: stList });
      subjectCount += chapterCount;
    }
    // keep units in syllabus order
    const ordered = [];
    for (const u of taxonomy.subjects.find((x) => x.id === s.id).units)
      if (units.has(u.name)) ordered.push({ name: u.name, chapters: units.get(u.name) });
    examEntry.subjects.push({ id: s.id, name: s.name, slug: s.slug, count: subjectCount, units: ordered });
    examEntry.count += subjectCount;
  }
  examEntry.years = [...examEntry.years].sort((a, b) => b - a);
  index.exams[exam] = examEntry;
}

index.totals = {
  published: published.length,
  held: held.length,
  notTranscribed: untouched.length,
  subtopics: Object.keys(subtopicNames).length,
  patterns: Object.values(patterns).reduce((a, p) => a + p.length, 0),
};
writeFileSync(join(ROOT, "index.json"), JSON.stringify(index, null, 1) + "\n");

console.log(`solved-pyq: ${published.length} published, ${held.length} held, ${untouched.length} not transcribed`);
for (const [exam, e] of Object.entries(index.exams))
  console.log(`  ${e.name}: ${e.count} across ${e.subjects.map((s) => `${s.name} ${s.count}`).join(", ")}`);
