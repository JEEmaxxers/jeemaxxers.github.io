/**
 * Solved PYQs — stage 2 helper: merge a batch of transcriptions into the raw files.
 *
 * Transcription itself is hand work: each question is read from its crop image and retyped as text
 * and LaTeX. This script only applies those transcriptions to content/solved-pyq/raw/, so that the
 * mechanical part (finding the record, filling the answer text, flipping the status) is consistent
 * and cannot quietly corrupt a record.
 *
 *   node scripts/solved-pyq/patch.mjs <patch.json>
 *
 * Patch shape — an object keyed by question id:
 *   { "jee-main-2026-04-05-s1-q01": {
 *       question, options[], solution, subtopic, pattern_id,
 *       chapter?, status?, notes?, svg?,
 *       answer_value?, answer_tolerance?, answer_indices?, answer_text?,
 *       answer_source?, accepted_answers?, accepted_note?                        } }
 *
 * A record is published only when it has a question, a solution, a subtopic, a pattern and an answer.
 * Anything short of that stays held, which is the safe direction.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { renderSpec } from "./figures.mjs";

const RAW = "content/solved-pyq/raw";
const patchPath = process.argv[2];
if (!patchPath) throw new Error("usage: node scripts/solved-pyq/patch.mjs <patch.json>");
const raw = JSON.parse(readFileSync(patchPath, "utf8"));

/* A patch may also carry taxonomy additions under _subtopics and _patterns. They are merged, never
 * overwritten: an existing subtopic name or pattern definition is left as it is, and every addition
 * is printed so it can be copied into SOLVED-PYQ-REPORT.md. */
const SUB_FILE = "content/solved-pyq/subtopics.json";
const PAT_FILE = "content/solved-pyq/patterns.json";
const { _subtopics = {}, _patterns = {}, ...patch } = raw;
if (Object.keys(_subtopics).length || Object.keys(_patterns).length) {
  const subs = JSON.parse(readFileSync(SUB_FILE, "utf8"));
  const pats = JSON.parse(readFileSync(PAT_FILE, "utf8"));
  const added = [];
  for (const [id, name] of Object.entries(_subtopics))
    if (!subs[id]) { subs[id] = name; added.push(`subtopic ${id} — ${name}`); }
  for (const [st, list] of Object.entries(_patterns)) {
    pats[st] = pats[st] || [];
    for (const p of list)
      if (!pats[st].some((x) => x.id === p.id)) { pats[st].push(p); added.push(`pattern ${st} / ${p.id} — ${p.name}`); }
  }
  writeFileSync(SUB_FILE, JSON.stringify(Object.fromEntries(Object.entries(subs).sort()), null, 1) + "\n");
  writeFileSync(PAT_FILE, JSON.stringify(Object.fromEntries(Object.entries(pats).sort()), null, 1) + "\n");
  if (added.length) {
    console.log(`taxonomy additions (log these in SOLVED-PYQ-REPORT.md):`);
    for (const a of added) console.log("  + " + a);
  }
}

const files = readdirSync(RAW).filter((f) => f.endsWith(".json")).sort();
const index = new Map();
const docs = new Map();
for (const f of files) {
  const doc = JSON.parse(readFileSync(join(RAW, f), "utf8"));
  docs.set(f, doc);
  for (const q of doc.questions) index.set(q.id, { f, q });
}

const unknown = [];
let applied = 0, published = 0, held = 0;
const answers = [];
const accepted = [];     // keys that accept several answers, and ours is one of them
const mismatched = [];   // ... and ours is not

for (const [id, p] of Object.entries(patch)) {
  const hit = index.get(id);
  if (!hit) { unknown.push(id); continue; }
  const q = hit.q;

  if (p.question !== undefined) q.question = p.question;
  if (p.options !== undefined) q.options = p.options;
  if (p.solution !== undefined) q.solution = p.solution;
  if (p.subtopic !== undefined) q.subtopic = p.subtopic;
  if (p.pattern_id !== undefined) q.pattern_id = p.pattern_id;
  if (p.svg !== undefined) q.svg = p.svg;
  // Hand-drawn option figures, the raw counterpart of option_svg_specs below.
  if (p.option_svgs !== undefined) q.option_svgs = p.option_svgs;
  // Skeletal structures are declared as a spec and drawn here, so the record still holds plain
  // generated SVG and nothing downstream has to know about the shorthand.
  if (p.svg_spec !== undefined) q.svg = renderSpec(p.svg_spec);
  if (p.option_svg_specs !== undefined) q.option_svgs = p.option_svg_specs.map((s) => (s ? renderSpec(s) : ""));
  if (p.notes !== undefined) q.notes = p.notes;
  // One option did not print in the source paper. The slot carries the fixed placeholder sentence and
  // this field names it (1-based), so the build and the audit can both insist that the placeholder is
  // never the keyed answer.
  if (p.source_defect !== undefined) q.source_defect = p.source_defect;
  if (p.format !== undefined) q.format = p.format;
  if (p.chapter !== undefined) {
    q.chapter = p.chapter;
    q.chapter_name = p.chapter_name ?? q.chapter_name;
    q.unit = p.unit ?? q.unit;
    q.chapter_source = "verified";
  } else if (p.question !== undefined) {
    // the transcriber read the question and left the chapter alone: that is a confirmation
    q.chapter_source = "verified";
  }

  // Fill in the answer text. For an option answer the official key gives the index; the text of that
  // option only becomes known once the options are transcribed.
  if (q.answer?.kind === "option" && q.options.length > q.answer.index)
    q.answer.text = q.options[q.answer.index];
  if (p.answer_indices !== undefined) {
    const ix = [...p.answer_indices].sort((a, b) => a - b);
    q.answer = ix.length === 1
      ? { kind: "option", index: ix[0], text: q.options[ix[0]] ?? "" }
      : { kind: "options", indices: ix, text: "" };
  }
  // A multi-correct answer reads as the option labels, so a locked card can name them without
  // repeating four option bodies.
  if (q.answer?.kind === "options" && q.answer.indices.every((i) => q.options.length > i))
    q.answer.text = q.answer.indices.map((i) => `(${i + 1})`).join(", ");
  if (p.answer_value !== undefined) { q.answer = { kind: "value", value: p.answer_value, text: String(p.answer_value) }; }
  // Numerical keys that accept a range: the checker treats |x - value| <= tolerance as correct.
  if (p.answer_tolerance !== undefined && q.answer?.kind === "value") q.answer.tolerance = p.answer_tolerance;
  if (p.answer_text !== undefined) q.answer.text = p.answer_text;
  /* Where the official key has no entry for a question, the transcriber's own worked answer is the
   * only one there is. Saying so is the point: the card then carries "Derived - verify" instead of
   * "Official key", so a reader knows whose answer they are trusting. */
  if (p.answer_source !== undefined) q.answer_source = p.answer_source;
  /* A single-correct question whose official key credits two different options. The stub reads that
   * key as one multi-answer, which would ask a reader to tick both; this field restores what the key
   * actually says - either one is credited - and the checker then accepts either. Give the accepted
   * set here and our own derivation in answer_indices; the check below still has to pass. */
  if (p.accepted_answers !== undefined) {
    q.accepted_answers = p.accepted_answers.map((a) =>
      Array.isArray(a)
        ? (a.length === 1
            ? { kind: "option", index: a[0], text: q.options[a[0]] ?? "" }
            : { kind: "options", indices: [...a].sort((x, y) => x - y), text: [...a].sort((x, y) => x - y).map((i) => `(${i + 1})`).join(", ") })
        : { kind: "value", value: a, text: String(a) });
  }
  // One line on why the official key accepts more than one answer, shown on the card beside them.
  if (p.accepted_note !== undefined) q.accepted_note = p.accepted_note;

  /* A stub made from the key table alone can carry an accepted answer with no text, because the
   * options were not transcribed yet. They are now, so fill it in - the card has to be able to name
   * each answer the key credits. */
  for (const a of q.accepted_answers ?? []) {
    if (a.text) continue;
    if (a.kind === "option") a.text = q.options?.[a.index] ?? "";
    else if (a.kind === "options") a.text = a.indices.map((i) => `(${i + 1})`).join(", ");
    else if (a.kind === "value") a.text = String(a.value);
  }

  /* A question whose official key accepts several answers is published only when our own derivation
   * matches one of them. The transcriber supplies that derivation in the patch - the one case where a
   * patch may carry an answer for an officially keyed question - and it is checked here rather than
   * taken on trust. */
  let altMismatch = false;
  if (q.accepted_answers?.length) {
    const same = (a, b) =>
      a?.kind === b?.kind &&
      (a.kind === "value" ? a.value === b.value
       : a.kind === "options" ? String(a.indices) === String(b.indices)
       : a.kind === "option" ? a.index === b.index
       : false);
    if (q.accepted_answers.some((alt) => same(alt, q.answer))) {
      accepted.push(`  ${id}  ->  ours: ${q.answer.text}  |  key accepts: ${q.accepted_answers.map((a) => a.text).join(" or ")}`);
    } else {
      altMismatch = true;
      mismatched.push(`  ${id}  ->  ours: ${q.answer?.text || q.answer?.kind}  |  key accepts: ${q.accepted_answers.map((a) => a.text).join(" or ")}`);
    }
  }

  const complete = q.question && q.solution && q.subtopic && q.pattern_id &&
                   q.answer?.text && (q.format !== "single" || q.options.length >= 2);
  if (p.status) q.status = p.status;
  else q.status = complete ? "published" : "held";

  // Clear the pipeline's own placeholder notes once the question is complete; a note written by the
  // transcriber is left alone. Both placeholders have to be listed: a question held by one run and
  // published by the next would otherwise keep "incomplete transcription" on a finished card.
  if (q.status === "published" && ["awaiting transcription", "incomplete transcription"].includes(q.notes)) q.notes = "";
  if (q.status === "held" && (!q.notes || q.notes === "awaiting transcription"))
    q.notes = "incomplete transcription";

  // An answer outside the accepted set holds the question whatever the patch asked for.
  if (altMismatch) {
    q.status = "held";
    q.notes = "our derivation matches none of the answers the official key accepts";
  }

  applied++;
  q.status === "published" ? published++ : held++;
  // Echo the keyed answer back. Transcribing an option list in the wrong order, or writing the
  // solution for the wrong choice, is the one mistake this pipeline cannot catch by itself, so the
  // answer the official key actually selects is printed for a read-back against the solution.
  if (q.status === "published" && p.solution !== undefined)
    answers.push(`  ${id}  →  ${String(q.answer.text).replace(/\s+/g, " ").slice(0, 90)}`);
}

for (const [f, doc] of docs) writeFileSync(join(RAW, f), JSON.stringify(doc, null, 1) + "\n");

if (accepted.length) {
  console.log(`official keys accepting more than one answer - ours is among them:`);
  for (const a of accepted) console.log(a);
}
if (mismatched.length) {
  console.log(`HELD - our derivation matches none of the accepted answers:`);
  for (const a of mismatched) console.log(a);
}
if (unknown.length) {
  console.error(`unknown question ids (nothing written for these): ${unknown.join(", ")}`);
  process.exit(1);
}
if (answers.length) { console.log("answers from the official key — read these back against each solution:"); for (const a of answers) console.log(a); }
console.log(`patched ${applied} questions: ${published} published, ${held} held`);

const totals = { total: 0, published: 0, held: 0, untouched: 0 };
for (const doc of docs.values())
  for (const q of doc.questions) {
    totals.total++;
    if (q.status === "published") totals.published++;
    else if (q.question) totals.held++;
    else totals.untouched++;
  }
console.log(`batch so far: ${totals.published} published, ${totals.held} held, ${totals.untouched} not yet transcribed (of ${totals.total})`);
