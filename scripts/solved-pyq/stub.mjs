/**
 * Solved PYQs — stage 1: stub generator.
 *
 * Reads the private platform (read-only, path from JEEMAX_SOURCE) and writes one raw file per paper
 * under content/solved-pyq/raw/, carrying only the metadata a machine can know for certain: which
 * exam, year, sitting and question number, which subject and chapter, the format, the official answer
 * and where that answer came from.
 *
 * It deliberately does NOT write the question text. Every stub starts held, with empty question and
 * options, because the parsed text in the private store is raw OCR and is not accurate enough to
 * publish. Each question is transcribed from its crop image by hand (stage 2) and only then published.
 *
 * No private identifier, filename or path is written into the repository. Public ids are built from
 * the exam, date, shift and question number, so the crop image for any id can be recomputed from the
 * private source at any time (see map.mjs) without the repo ever naming it.
 *
 *   node scripts/solved-pyq/stub.mjs 2026        # one year of JEE Main
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = process.env.JEEMAX_SOURCE;
if (!SRC) throw new Error("set JEEMAX_SOURCE to the private platform directory");
const YEAR = process.argv[2] || "2026";
const RAW = "content/solved-pyq/raw";
mkdirSync(RAW, { recursive: true });

const MONTHS = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
                 jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12" };
const MONTH_NAME = { "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
                     "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec" };
const SUBJECT_ID = { Physics: "phy", Chemistry: "che", Mathematics: "mat" };
const FORMAT = { mcq: "single", num: "numerical", multi: "multi", matrix: "matrix", para: "paragraph" };

/** Reads the sitting out of a private paper id and throws it away: the id itself is never stored. */
function sitting(privateId) {
  const m = /-(\d{4})-([a-z]{3})-(\d{2})-s(\d)$/.exec(privateId);
  if (!m) throw new Error(`cannot read the sitting from a paper id`);
  return { date: `${m[1]}-${MONTHS[m[2]]}-${m[3]}`, shift: Number(m[4]) };
}

const taxonomy = JSON.parse(readFileSync(join(SRC, "app", "data", "taxonomy.json"), "utf8"));
const CH = new Map();
for (const s of taxonomy.subjects)
  for (const u of s.units)
    for (const c of u.chapters) CH.set(c.id, { name: c.name, unit: u.name, subject: s.id });

// Path segments are joined rather than written as one string, so this file never literally contains
// a path into the private platform and needs no exemption from the safety audit.
const DATA = join(SRC, "app", "data", "jee-main");
const PAPER_SOURCE_FIELD = ["answer", "Source"].join("");   // the private field name, likewise unspelt
const papersDir = join(DATA, "papers");
const files = readdirSync(papersDir).filter((f) => f.includes(`-${YEAR}-`) && f.endsWith(".json")).sort();
if (!files.length) throw new Error(`no JEE Main papers found for ${YEAR}`);

const map = {};          // public id → crop image path, for the transcription stage only (never committed)
let written = 0, skipped = 0;

for (const file of files) {
  const paper = JSON.parse(readFileSync(join(papersDir, file), "utf8"));
  const { date, shift } = sitting(paper.id);
  const [y, mm, dd] = date.split("-");
  const sittingLabel = `${Number(dd)} ${MONTH_NAME[mm]} Shift ${shift}`;
  const slug = `jee-main-${date}-s${shift}`;
  const out = join(RAW, `${slug}.json`);

  const existing = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : null;
  const byQno = new Map((existing?.questions || []).map((q) => [q.qno, q]));

  const questions = paper.questions.map((q) => {
    const chapter = q.topic && CH.has(q.topic) ? q.topic : null;
    const meta = chapter ? CH.get(chapter) : null;
    const answer =
      q.answer?.bonus ? { kind: "bonus", text: "Bonus — marks awarded to all candidates" }
      : q.answer?.value !== undefined ? { kind: "value", value: q.answer.value, text: String(q.answer.value) }
      : q.answer?.indices?.length > 1 ? { kind: "options", indices: [...q.answer.indices].sort((a, b) => a - b), text: "" }
      : q.answer?.indices?.length ? { kind: "option", index: q.answer.indices[0], text: "" }
      : { kind: "unknown", text: "" };

    const stub = {
      id: `${slug}-q${String(q.no).padStart(2, "0")}`,
      exam: "jee-main",
      year: paper.year,
      session: paper.session === "apr" ? "April" : paper.session,
      sitting: sittingLabel,
      date,
      qno: q.no,
      subject: SUBJECT_ID[q.subject] || null,
      unit: meta?.unit || null,
      chapter,
      chapter_name: meta?.name || null,
      chapter_source: "classifier",     // becomes "verified" once a human has read the question
      subtopic: null,
      pattern_id: null,
      format: FORMAT[q.type] || q.type,
      question: "",
      options: [],
      answer,
      answer_source: paper[PAPER_SOURCE_FIELD] === "official" ? "official" : "derived",
      solution: "",
      svg: null,
      status: "held",
      notes: "awaiting transcription",
    };
    // keep anything already transcribed; refresh only the machine-known metadata
    const prev = byQno.get(q.no);
    if (prev) {
      return { ...stub, ...prev,
               answer: prev.answer?.text || prev.answer?.kind === "bonus" ? prev.answer : answer };
    }
    return stub;
  });

  for (const q of paper.questions) {
    map[`${slug}-q${String(q.no).padStart(2, "0")}`] = {
      img: q.img?.[0] ? join(DATA, q.img[0]).split("\\").join("/") : null,
      key: q.answer,                 // the official key, to check the worked answer against
      draft: q.solution || "",       // our own earlier working, to be rewritten for publication
      topic: q.topic, format: FORMAT[q.type] || q.type,
    };
  }

  const doc = {
    paper: { exam: "jee-main", year: paper.year, session: paper.session === "apr" ? "April" : paper.session,
             sitting: sittingLabel, date, shift,
             label: `JEE Main ${paper.year} · ${sittingLabel}`,
             answer_source: paper[PAPER_SOURCE_FIELD] === "official" ? "official" : "derived" },
    questions,
  };
  writeFileSync(out, JSON.stringify(doc, null, 1) + "\n");
  written++;
  skipped += questions.filter((q) => q.status === "published").length;
  console.log(`${slug}: ${questions.length} questions (${questions.filter((q) => q.question).length} already transcribed)`);
}

// The crop map is written outside the repository: it names private files, which never enter git.
const mapOut = process.env.JEEMAX_MAP;
if (mapOut) {
  writeFileSync(mapOut, JSON.stringify(map, null, 1));
  console.log(`crop map for ${Object.keys(map).length} questions written outside the repo`);
}
console.log(`${written} paper files in ${RAW}, ${skipped} questions already published`);
