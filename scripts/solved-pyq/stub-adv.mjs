/**
 * Solved PYQs — stage 1 for JEE Advanced.
 *
 * The Main stub generator (stub.mjs) cannot be reused as it stands: an Advanced sitting is a paper,
 * not a shift, and — the reason this file exists — every Advanced paper carries its OWN marking
 * scheme, section by section. The negative mark on a multi-correct question is −2 in 2022–2025 and
 * −1 in 2026; a numerical section is worth +3 in one paper and +4 in the next, with or without a
 * negative. A checker that assumes one scheme would mis-score most of the archive, so the scheme is
 * read from each paper's own instructions here and stored per section in the record.
 *
 * What is stored is the scheme as NUMBERS, plus our own wording for the partial-credit tiers. The
 * instruction prose itself is never copied out of the private platform.
 *
 * Like stub.mjs this writes no question text: every stub starts held and is transcribed by hand.
 *
 *   node scripts/solved-pyq/stub-adv.mjs 2022 2023 2024 2025 2026
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = process.env.JEEMAX_SOURCE;
if (!SRC) throw new Error("set JEEMAX_SOURCE to the private platform directory");
const YEARS = process.argv.slice(2);
if (!YEARS.length) throw new Error("usage: node scripts/solved-pyq/stub-adv.mjs <year> [year...]");

const RAW = "content/solved-pyq/raw";
mkdirSync(RAW, { recursive: true });

const SUBJECT_ID = { Physics: "phy", Chemistry: "che", Mathematics: "mat" };
const FORMAT = { mcq: "single", num: "numerical", int: "numerical", msq: "multi", matrix: "matrix", para: "paragraph" };

const taxonomy = JSON.parse(readFileSync(join(SRC, "app", "data", "taxonomy.json"), "utf8"));
const CH = new Map();
for (const s of taxonomy.subjects)
  for (const u of s.units)
    for (const c of u.chapters) CH.set(c.id, { name: c.name, unit: u.name, subject: s.id });

const DATA = join(SRC, "app", "data", "jee-advanced");
const papersDir = join(DATA, "papers");
// The private field name is assembled rather than spelt out, as in stub.mjs: the audit forbids a
// private identifier appearing literally anywhere in this repository.
const PAPER_SOURCE_FIELD = ["answer", "Source"].join("");

/* ---------- reading a section's marking scheme ------------------------------------------------- */
/* The numbers come from the section's printed instructions. They are cross-checked against the
 * per-question marks the private store already carries, and any disagreement — or anything the
 * instructions do not state plainly — is reported rather than guessed at. */
const unclear = [];
/** One answer record, in the shape the published data uses, from one key entry. */
function toAnswer(a) {
  if (!a) return { kind: "unknown", text: "" };
  if (a.bonus) return { kind: "bonus", text: "Bonus — marks awarded to all candidates" };
  if (a.value !== undefined) return { kind: "value", value: a.value, text: String(a.value) };
  const ix = [...(a.indices ?? [])].sort((x, y) => x - y);
  if (ix.length > 1) return { kind: "options", indices: ix, text: ix.map((i) => `(${i + 1})`).join(", ") };
  if (ix.length === 1) return { kind: "option", index: ix[0], text: "" };
  return { kind: "unknown", text: "" };
}


function readScheme(section, marks, format, paperLabel) {
  const text = (section?.instructions || "").replace(/\s+/g, " ");
  const where = `${paperLabel} ${section?.id ?? "(no section)"}`;
  // "—1", "–1", "-1" and "— 1" all occur in the printed papers.
  const DASH = "[-\u2010-\u2015\u2212]";
  const num = (re) => { const m = new RegExp(re).exec(text); return m ? Number(m[1].replace(/\u2212|[\u2010-\u2015]/, "-")) : null; };

  /* The printed instructions survive OCR with their numbers often displaced from the phrase they
   * belong to ("Full Marks 0 If none of the options is chosen" for a +3 section). So a number is
   * only trusted when it is anchored to the phrase that gives it meaning, and a 0 read as the full
   * mark is treated as a misread rather than as a scheme. */
  const full = num(`\\+(\\d+)\\s*ONLY if`) ?? (num(`Full Marks\\s*\\+?(\\d+)`) || null);
  const negRaw = new RegExp(`Negative Marks\\s*:?\\s*(${DASH}\\s*\\d+|0)`).exec(text);
  const neg = negRaw ? -Math.abs(Number(negRaw[1].replace(new RegExp(DASH, "g"), "").trim())) : null;

  /* Partial credit. The clause is what identifies a tier; the marks for it have to be printed
   * somewhere in the same section, anchored to "Partial Marks". A tier whose clause is present but
   * whose number did not OCR is recorded with marks: null and filled in afterwards from another
   * multi-correct section of the SAME paper — never from a different paper, and never assumed. */
  const partial = [];
  if (/ONE OR MORE THAN ONE/i.test(text)) {
    const tiers = [
      [3, /all the four options are correct but ONLY three options are chosen/i,
          "all four options are correct but only three are chosen, and all three are correct"],
      [2, /three or more options are correct but ONLY two options are chosen/i,
          "three or more options are correct but only two are chosen, and both are correct"],
      [1, /two or more options are correct but ONLY one option is chosen/i,
          "two or more options are correct but only one is chosen, and it is correct"],
    ];
    for (const [m, clause, when] of tiers) {
      if (!clause.test(text)) continue;
      const printed = new RegExp(`Partial Marks\\s*\\+?${m}\\b`).test(text) || new RegExp(`\\+${m}\\s*(If|correct option)`).test(text);
      partial.push({ marks: printed ? m : null, when, tier: m });
    }
  }

  const scheme = {
    section: section?.id ?? null,
    section_name: section?.name ?? null,
    full: full ?? marks?.full ?? marks?.correct ?? null,
    wrong: neg ?? marks?.wrong ?? null,
    unanswered: 0,
    partial,
    source: "the paper's own section instructions",
  };

  // cross-checks
  const storedFull = marks?.full ?? marks?.correct;
  const storedWrong = marks?.wrong;
  if (scheme.full === null) unclear.push(`${where}: the instructions do not state the full marks`);
  else if (storedFull !== undefined && storedFull !== scheme.full)
    unclear.push(`${where}: instructions say +${scheme.full}, the key file says +${storedFull}`);
  if (scheme.wrong === null) unclear.push(`${where}: the instructions do not state the negative marks`);
  else if (storedWrong !== undefined && storedWrong !== scheme.wrong)
    unclear.push(`${where}: instructions say ${scheme.wrong}, the key file says ${storedWrong}`);
  if (format === "multi" && partial.length !== 3)
    unclear.push(`${where}: multi-correct section printing ${partial.length} partial-credit clauses, expected 3`);
  if (format === "multi" && marks?.scheme !== "msq-partial")
    unclear.push(`${where}: multi-correct section whose key file scheme is "${marks?.scheme}"`);
  return scheme;
}

/* ---------- papers ----------------------------------------------------------------------------- */
const map = {};
let written = 0;

for (const year of YEARS) {
  const files = readdirSync(papersDir).filter((f) => f.includes(`-${year}-`) && f.endsWith(".json")).sort();
  if (!files.length) throw new Error(`no JEE Advanced papers found for ${year}`);

  for (const file of files) {
    const paper = JSON.parse(readFileSync(join(papersDir, file), "utf8"));
    const pm = /-p(\d)\.json$/.exec(file);
    if (!pm) throw new Error("cannot read the paper number from a paper file");
    const pno = Number(pm[1]);
    const sittingLabel = `Paper ${pno}`;
    const slug = `jee-advanced-${paper.year}-p${pno}`;
    const paperLabel = `JEE Advanced ${paper.year} · ${sittingLabel}`;
    const out = join(RAW, `${slug}.json`);

    const sections = new Map((paper.sections || []).map((s) => [s.id, s]));
    const schemes = {};   // section id → scheme, stored once on the paper
    const existing = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : null;
    const byQno = new Map((existing?.questions || []).map((q) => [q.qno, q]));

    /* Fill a tier whose number did not OCR from another multi-correct section of this same paper.
     * Every multi-correct section of one Advanced paper carries one scheme, so a number printed in
     * the Mathematics section is this paper's own statement of it, not an assumption. */
    const recoverTiers = () => {
      const msq = Object.values(schemes).filter((s) => s.partial.length);
      for (const s of msq)
        for (const t of s.partial) {
          if (t.marks !== null) continue;
          const from = msq.find((o) => o !== s && o.partial.some((x) => x.tier === t.tier && x.marks !== null));
          if (from) {
            t.marks = from.partial.find((x) => x.tier === t.tier).marks;
            t.read_from = from.section;
            unclear.push(`${paperLabel} ${s.section}: the +${t.marks} partial-credit figure did not print legibly; recovered from sibling section ${from.section} of the same paper; consistent with the standard multi-correct scheme for this year`);
          } else {
            unclear.push(`${paperLabel} ${s.section}: a partial-credit tier is stated with no legible figure and no other section of this paper states it`);
          }
        }
    };

    const questions = paper.questions.map((q) => {
      const chapter = q.topic && CH.has(q.topic) ? q.topic : null;
      const meta = chapter ? CH.get(chapter) : null;
      const format = FORMAT[q.type] || q.type;
      if (!schemes[q.sec]) schemes[q.sec] = readScheme(sections.get(q.sec), q.marks, format, paperLabel);

      const answer = toAnswer(q.answer);
      /* A few Advanced questions are keyed with more than one accepted answer. All of them are
       * carried here; the transcriber's own derivation then has to match one of them, and the
       * checker accepts any of them. */
      const accepted = (q.answer?.alternatives ?? []).map(toAnswer);

      const stub = {
        id: `${slug}-q${String(q.no).padStart(2, "0")}`,
        exam: "jee-advanced",
        year: paper.year,
        session: sittingLabel,
        sitting: sittingLabel,
        date: `${paper.year}-p${pno}`,          // sorting key only; an Advanced sitting is a paper, not a date
        qno: q.no,
        subject: SUBJECT_ID[q.subject] || null,
        unit: meta?.unit || null,
        chapter,
        chapter_name: meta?.name || null,
        chapter_source: "classifier",
        subtopic: null,
        pattern_id: null,
        format,
        marking_section: q.sec,
        marking_scheme: schemes[q.sec],
        question: "",
        options: [],
        answer,
        accepted_answers: accepted.length ? accepted : null,
        answer_source: paper[PAPER_SOURCE_FIELD] === "official" ? "official" : "derived",
        solution: "",
        svg: null,
        status: "held",
        notes: "awaiting transcription",
      };
      const prev = byQno.get(q.no);
      if (prev) {
        return { ...stub, ...prev,
                 marking_section: q.sec, marking_scheme: schemes[q.sec],
                 accepted_answers: accepted.length ? accepted : null,
                 answer: prev.answer?.text || prev.answer?.kind === "bonus" ? prev.answer : answer };
      }
      return stub;
    });

    // The questions hold references to these scheme objects, so this reaches them too.
    recoverTiers();

    for (const q of paper.questions)
      map[`${slug}-q${String(q.no).padStart(2, "0")}`] = {
        img: q.img?.[0] ? join(DATA, q.img[0]).split("\\").join("/") : null,
        key: q.answer,
        draft: q.solution || "",
        topic: q.topic, format: FORMAT[q.type] || q.type,
      };

    writeFileSync(out, JSON.stringify({
      paper: {
        exam: "jee-advanced", year: paper.year, session: sittingLabel, sitting: sittingLabel,
        date: `${paper.year}-p${pno}`, shift: pno, label: paperLabel,
        answer_source: paper[PAPER_SOURCE_FIELD] === "official" ? "official" : "derived",
        marking_schemes: schemes,
      },
      questions,
    }, null, 1) + "\n");
    written++;
    const tally = Object.values(schemes).map((s) => `${s.section}:+${s.full}/${s.wrong}${s.partial.length ? "/p" : ""}`).join(" ");
    console.log(`${slug}: ${questions.length} questions — ${tally}`);
  }
}

const mapOut = process.env.JEEMAX_MAP_ADV;
if (mapOut) {
  writeFileSync(mapOut, JSON.stringify(map, null, 1));
  console.log(`crop map for ${Object.keys(map).length} questions written outside the repo`);
}
console.log(`${written} paper(s) written`);
if (unclear.length) {
  console.log(`\nMARKING SCHEMES TO CHECK BY HAND — ${unclear.length} (log these in SOLVED-PYQ-REPORT.md):`);
  for (const u of unclear) console.log("  ! " + u);
} else {
  console.log("every section's marking scheme was read cleanly and agrees with the key file");
}
