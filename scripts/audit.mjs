/**
 * Safety audit — runs before every build and again on dist/ in CI.
 *
 * It fails the build if anything from the private platform could have leaked into the public repo or
 * the built site: question/answer/solution artefacts, paper ids, images or PDFs, local paths, personal
 * details, or any 12-word sequence that also appears in the private question banks.
 *
 *   node scripts/audit.mjs            # repo + dist (dist checked only if it exists)
 *   node scripts/audit.mjs --dist     # dist only
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, extname, posix } from "node:path";
import { createHash } from "node:crypto";

const ONLY_DIST = process.argv.includes("--dist");
const failures = [];
const fail = (file, rule, detail) => failures.push({ file, rule, detail });

/* ---------- which files to look at --------------------------------------------------------- */
const SKIP_DIRS = new Set(["node_modules", ".git", ".astro", ".github/workflows/cache"]);
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const rel = (p) => relative(process.cwd(), p).split("\\").join("/");

const repoFiles = ONLY_DIST ? [] : walk(process.cwd()).filter((p) => !rel(p).startsWith("dist/"));
const distFiles = existsSync("dist") ? walk("dist") : [];
const allFiles = [...repoFiles, ...distFiles];

/* ---------- 1. file types ------------------------------------------------------------------- */
// Images are allowed only from this list. Charts are inline SVG inside HTML, so no chart files exist.
/* The brand assets are the only images on the site, and each one must be byte-for-byte what
 * scripts/brand/make-assets.mjs draws. public/brand-assets.sha256 records those hashes, so an image
 * cannot be swapped in under an allowed name — a crop from the private platform saved as og.png
 * fails the hash, not just the name. */
const BRAND_HASHES = new Map(
  (existsSync("public/brand-assets.sha256") ? readFileSync("public/brand-assets.sha256", "utf8") : "")
    .split("\n").filter(Boolean)
    .map((line) => { const [h, f] = line.trim().split(/\s+/); return [f, h]; }));
const IMAGE_ALLOWLIST = new Set([...BRAND_HASHES.keys()].flatMap((f) => [`public/${f}`, `dist/${f}`]));
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".tif", ".tiff", ".svg", ".ico", ".avif"]);
for (const p of allFiles) {
  const r = rel(p), ext = extname(p).toLowerCase();
  if (ext === ".pdf") fail(r, "pdf file", "PDFs are never published");
  if (IMAGE_EXT.has(ext) && !IMAGE_ALLOWLIST.has(r)) fail(r, "image file", `${ext} outside the image allowlist`);
  else if (IMAGE_EXT.has(ext)) {
    const want = BRAND_HASHES.get(r.replace(/^(public|dist)\//, ""));
    const got = createHash("sha256").update(readFileSync(p)).digest("hex");
    if (want && want !== got)
      fail(r, "image file", "does not match the brand asset of that name — re-run scripts/brand/make-assets.mjs");
  }
}

/* ---------- 2 + 3. forbidden strings -------------------------------------------------------- */
// Structural names from the private platform (not ordinary English words — the About page is allowed
// to say that answer keys are not published).
// The three identity needles are assembled from fragments so that this file does not itself contain
// the private repo name, the other account handle or the author's surname — the audit holds itself to
// the same rule it enforces, with no exemption.
const frag = (...parts) => new RegExp(parts.join(""), "i");
const PATTERNS = [
  { rule: "private repo name", re: frag("JEE", "_MAIN_ADV", "_CET", "_ALL") },
  { rule: "other github account", re: frag("jeet", "ops", "7") },
  { rule: "personal name", re: frag("mun", "shi") },
  { rule: "excluded/staging tree", re: /_excluded|_staging/i },
  { rule: "test centre zone", re: /test[-_\s]?cent(er|re)/i },
  { rule: "OCR artefact", re: /ocr[_-]?all|ocr\.jsonl|\.jsonl\b|build\/pages\b/i },
  { rule: "private data path", re: /app\/data\/[a-z-]+\/(papers|solutions|img)\b/i },
  { rule: "paper id", re: /\b(jm|ja|cet)-(19|20)\d{2}-[a-z0-9-]+/i },
  { rule: "page render file", re: /\bp\d{3}\.png\b/i },
  { rule: "crops directory", re: /\bcrops?\//i },
  { rule: "private field name", re: /\banswerSource\b|\bneedsReview\b|\breviewReason\b/ },
  { rule: "answer key artefact", re: /answer[-_]keys?\.(json|tsv|csv|pdf)|keys?\.tsv/i },
  { rule: "absolute windows path", re: /\b[A-Za-z]:[\\/](?:Users|JEE|Windows|Program Files|Temp|Documents)\b/i },
  { rule: "absolute unix home path", re: /\/(?:home|Users)\/[A-Za-z0-9._-]+\//},
];
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
/* The only two addresses allowed anywhere on the site or in the repo: the account's noreply commit
 * address, and the project's own public contact address. Every other address — above all the
 * author's personal one — is a leak and fails the audit. */
const EMAIL_OK = new Set([
  "364752399+JEEmaxxers@users.noreply.github.com",
  "jeemaxxers@gmail.com",
]);

const TEXT_EXT = new Set([".html", ".xml", ".txt", ".css", ".js", ".mjs", ".cjs", ".json", ".md", ".astro", ".yml", ".yaml", ".ts"]);
// Files that are allowed to mention the private structure because that is their job.
const SELF_EXEMPT = new Set(["scripts/audit.mjs", "scripts/extract.mjs", "scripts/make-shingles.mjs"]);

const textFiles = allFiles.filter((p) => TEXT_EXT.has(extname(p).toLowerCase()));
for (const p of textFiles) {
  const r = rel(p);
  if (r === "package-lock.json" || r.startsWith("dist/_astro/") && extname(p) === ".css") {
    // third-party bundles: still checked for identity leaks below, but not for structural names
  }
  const body = readFileSync(p, "utf8");
  if (!SELF_EXEMPT.has(r)) {
    for (const { rule, re } of PATTERNS) {
      const m = re.exec(body);
      if (m) fail(r, rule, JSON.stringify(m[0].slice(0, 60)));
    }
  } else {
    // the scripts may name patterns, but never a real local path or account
    for (const { rule, re } of PATTERNS.filter((x) => /windows path|unix home|repo name|github account|personal name/.test(x.rule))) {
      const m = re.exec(body);
      if (m) fail(r, rule, JSON.stringify(m[0].slice(0, 60)));
    }
  }
  for (const m of body.matchAll(EMAIL_RE)) {
    const e = m[0];
    if (!EMAIL_OK.has(e) && !/@(example|sentry|schema|www|ns\d)\./i.test(e)) fail(r, "email address", e);
  }
}

/* ---------- 4. 12-word overlap with the private question banks ------------------------------ */
/* Two indexes, two rules:
 *   question — exam question text and options. ANY 12-word match is a hard failure.
 *   prose    — the author's own worked-solution writing. These are his own words, so a short
 *              coincidence (he explains a standard result the same way twice) is reported but does
 *              not fail; a run of 20+ words means a solution block was pasted in, and that fails.   */
const SHINGLES = "scripts/question-shingles.json";
const PROSE_FAIL_WORDS = 20;
const notes = [];
if (!existsSync(SHINGLES)) {
  fail(SHINGLES, "missing overlap index", "run scripts/make-shingles.mjs with JEEMAX_SOURCE set");
} else {
  const idx = JSON.parse(readFileSync(SHINGLES, "utf8"));
  const qset = new Set(idx.question || []);
  const pset = new Set(idx.prose || []);
  const N = idx.n || 12;
  const hash = (s) => createHash("sha256").update(idx.salt + "|" + s).digest("hex").slice(0, 16);
  const normalise = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const visible = (html) =>
    html.replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<annotation[\s\S]*?<\/annotation>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&[a-z#0-9]+;/gi, " ");

  // Overlapping windows describe one passage: merge them so a region's length is in words, not windows.
  const regions = (hits) => {
    const out = [];
    for (const i of hits) {
      const last = out[out.length - 1];
      if (last && i <= last.end - N + 1 + 1) last.end = i + N;
      else out.push({ start: i, end: i + N });
    }
    return out.map((r) => ({ ...r, words: r.end - r.start }));
  };

  // The Solved PYQs zone publishes past questions on purpose, with their source named on every card,
  // so an overlap there is the point rather than a leak. The exemption is strictly path-scoped: the
  // same sentence appearing on any other page of the site still fails the build.
  const SOLVED = (r) => r.startsWith("content/solved-pyq/") || /(^|\/)solved-pyq\//.test(r);

  const targets = [...distFiles.filter((p) => p.endsWith(".html")),
                   ...repoFiles.filter((p) => rel(p).startsWith("content/"))];
  let checked = 0, grams = 0, exempt = 0;
  for (const p of targets) {
    if (SOLVED(rel(p))) { exempt++; continue; }
    const raw = readFileSync(p, "utf8");
    const words = normalise(p.endsWith(".html") ? visible(raw) : raw).split(" ").filter(Boolean);
    checked++;
    const qhits = [], phits = [];
    for (let i = 0; i + N <= words.length; i++) {
      grams++;
      const h = hash(words.slice(i, i + N).join(" "));
      if (qset.has(h)) qhits.push(i);
      else if (pset.has(h)) phits.push(i);
    }
    for (const r of regions(qhits))
      fail(rel(p), "question-text overlap", `${r.words} words from word ${r.start} also appear in the private question banks`);
    for (const r of regions(phits)) {
      if (r.words >= PROSE_FAIL_WORDS)
        fail(rel(p), "solution-prose overlap", `${r.words} consecutive words also appear in a private worked solution`);
      else
        notes.push(`${rel(p)}: ${r.words} words at word ${r.start} match the author's own private solution prose (allowed, his own writing)`);
    }
  }
  console.log(`overlap check: ${grams.toLocaleString("en-IN")} ${N}-word sequences across ${checked} files ` +
              `against ${qset.size.toLocaleString("en-IN")} question + ${pset.size.toLocaleString("en-IN")} prose sequences ` +
              `(${exempt} Solved PYQ files exempt by path)`);
  if (notes.length) {
    console.log(`
${notes.length} own-prose coincidence(s) under ${PROSE_FAIL_WORDS} words (reported, not failures):`);
    for (const n of notes) console.log(`  ${n}`);
    console.log("");
  }
}

/* ---------- 5. Solved PYQs integrity ---------------------------------------------------------- */
/* The one zone allowed to carry question text has to earn it: a published question must be complete,
 * must point at a pattern that exists, and a question held back must not appear in the built site. */
const SOLVED_ROOT = "content/solved-pyq";
if (existsSync(SOLVED_ROOT)) {
  const patternsFile = join(SOLVED_ROOT, "patterns.json");
  const subtopicsFile = join(SOLVED_ROOT, "subtopics.json");
  if (!existsSync(patternsFile)) fail(patternsFile, "missing pattern taxonomy", "patterns.json is required");
  else {
    const patterns = JSON.parse(readFileSync(patternsFile, "utf8"));
    const subtopics = existsSync(subtopicsFile) ? JSON.parse(readFileSync(subtopicsFile, "utf8")) : {};
    const known = new Map(Object.entries(patterns).map(([st, list]) => [st, new Set(list.map((p) => p.id))]));

    // Published pages: every question complete, every pattern real, every pattern shown in use.
    const pageFiles = walk(SOLVED_ROOT).filter((p) => {
      const r = rel(p);
      return r.endsWith(".json") && !r.includes("/raw/") &&
             !/(patterns|subtopics|index)\.json$/.test(r);
    });
    const heldIds = new Set();
    const rawDir = join(SOLVED_ROOT, "raw");
    if (existsSync(rawDir)) {
      for (const f of readdirSync(rawDir).filter((x) => x.endsWith(".json"))) {
        for (const q of JSON.parse(readFileSync(join(rawDir, f), "utf8")).questions || [])
          if (q.status !== "published") heldIds.add(q.id);
      }
    }

    for (const p of pageFiles) {
      const r = rel(p);
      const doc = JSON.parse(readFileSync(p, "utf8"));
      const used = new Set();
      for (const q of doc.questions || []) {
        const at = `${r} ${q.id}`;
        if (!q.question?.trim()) fail(r, "incomplete published question", `${q.id} has no question text`);
        if (!q.solution?.trim()) fail(r, "incomplete published question", `${q.id} has no solution`);
        if (!String(q.answer?.text ?? "").trim()) fail(r, "incomplete published question", `${q.id} has no answer`);
        if (!["official", "derived"].includes(q.answer_source))
          fail(r, "incomplete published question", `${q.id} has no valid answer_source`);
        if (!q.pattern_id || !known.get(doc.subtopic)?.has(q.pattern_id))
          fail(r, "unknown pattern", `${q.id} points at pattern ${q.pattern_id} which is not defined for ${doc.subtopic}`);
        if (!subtopics[doc.subtopic]) fail(r, "unknown subtopic", `${doc.subtopic} has no display name`);
        if (heldIds.has(q.id)) fail(r, "held question published", `${q.id} is held in the raw file but appears here`);
        if (q.svg && /<image\b|base64|xlink:href/i.test(q.svg))
          fail(r, "raster inside an svg", `${q.id} embeds an image rather than drawn vector shapes`);

        /* Every JEE Advanced paper marks its own sections, so a published Advanced question that can
         * be partially or negatively marked must carry that paper's scheme, with every figure in it. */
        if (q.exam === "jee-advanced" && ["multi", "numerical"].includes(q.format)) {
          const ms = q.marking_scheme;
          if (!ms) fail(r, "no marking scheme", `${q.id} is an Advanced ${q.format} question with no marking scheme`);
          else if (typeof ms.full !== "number" || typeof ms.wrong !== "number")
            fail(r, "incomplete marking scheme", `${q.id} has a marking scheme without full or negative marks`);
          else if (q.format === "multi" &&
                   ((ms.partial ?? []).length !== 3 || (ms.partial ?? []).some((t) => typeof t.marks !== "number")))
            fail(r, "incomplete marking scheme", `${q.id} is multi-correct without three complete partial-credit tiers`);
        }

        /* A placeholder stands where the source paper failed to print an option. It must be declared,
         * it must be the only one, and it must never be the option the key selects. */
        const ph = (q.options ?? [])
          .map((o, i) => (o === `Option (${i + 1}) is unreadable in the official question paper.` ? i : -1))
          .filter((i) => i >= 0);
        if (ph.length > 1) fail(r, "placeholder option", `${q.id} has more than one placeholder option`);
        if (q.source_defect !== undefined && !ph.includes(q.source_defect - 1))
          fail(r, "placeholder option", `${q.id} declares source_defect ${q.source_defect} with no placeholder there`);
        for (const i of ph) {
          if (q.source_defect !== i + 1)
            fail(r, "placeholder option", `${q.id} has an undeclared placeholder at option ${i + 1}`);
          const keyed = q.answer?.kind === "option" ? [q.answer.index]
                      : q.answer?.kind === "options" ? q.answer.indices : [];
          if (keyed.includes(i))
            fail(r, "placeholder is the answer", `${q.id} keys option ${i + 1}, which is the unreadable one`);
        }
        /* Some official keys accept more than one answer. Every accepted answer has to be a real
         * option or a real number, our published answer has to be one of them, and an unreadable
         * option can no more be accepted than it can be keyed. A bonus question has no answer to
         * accept at all. */
        if (q.accepted_answers != null) {
          const alts = q.accepted_answers;
          const n = q.options?.length || 0;
          if (!Array.isArray(alts) || alts.length < 2)
            fail(r, "alternative answers", `${q.id} has accepted_answers with fewer than two answers`);
          else {
            for (const a of alts) {
              const ok = a?.kind === "value" ? typeof a.value === "number"
                : a?.kind === "option" ? Number.isInteger(a.index) && a.index >= 0 && a.index < n
                : a?.kind === "options" ? a.indices?.length > 0 && a.indices.every((i) => Number.isInteger(i) && i >= 0 && i < n)
                : false;
              if (!ok) fail(r, "alternative answers", `${q.id} has an accepted answer that is not a usable answer: ${JSON.stringify(a)}`);
              if (!String(a?.text ?? "").trim())
                fail(r, "alternative answers", `${q.id} has an accepted answer with no text`);
              const ix = a?.kind === "option" ? [a.index] : a?.kind === "options" ? (a.indices ?? []) : [];
              for (const i of ph)
                if (ix.includes(i))
                  fail(r, "placeholder is the answer", `${q.id} accepts option ${i + 1}, which is the unreadable one`);
            }
            const same = (a, b) =>
              a?.kind === b?.kind &&
              (a.kind === "value" ? a.value === b.value
               : a.kind === "options" ? String(a.indices) === String(b.indices)
               : a.kind === "option" ? a.index === b.index : false);
            if (!alts.some((a) => same(a, q.answer)))
              fail(r, "alternative answers", `${q.id} publishes an answer that is not among the accepted ones`);
          }
          if (q.answer?.kind === "bonus")
            fail(r, "alternative answers", `${q.id} is a bonus question carrying accepted answers`);
        }
        if (q.answer?.kind === "bonus" && q.answer.text !== "Bonus — marks awarded to all candidates")
          fail(r, "bonus question", `${q.id} is a bonus question without the fixed bonus answer text`);

        used.add(q.pattern_id);
      }
      for (const p2 of doc.patterns || [])
        if (!used.has(p2.id)) fail(r, "empty pattern shown", `${p2.id} is listed on the page with no published question`);
    }

    // A held question must not reach the built site at all.
    if (heldIds.size) {
      for (const p of distFiles.filter((x) => x.endsWith(".html"))) {
        const body = readFileSync(p, "utf8");
        for (const id of heldIds)
          if (body.includes(`id="${id}"`)) fail(rel(p), "held question published", `${id} is held but rendered here`);
      }
    }
    console.log(`solved-pyq: ${pageFiles.length} subtopic files checked, ${heldIds.size} question(s) held back`);
  }
}

/* ---------- 6. Solved PYQs: no answer before an attempt --------------------------------------- */
/* The cards are meant to be answerable, so the built HTML must not give the answer away on load.
 * Everything below is checked against the real output, not the source, because a stray utility class
 * or an accidentally-open <details> would only show up there. */
const answerPages = distFiles.filter((p) => rel(p).includes("/solved-pyq/") && p.endsWith(".html"));
let cardsChecked = 0;
for (const p of answerPages) {
  const r = rel(p);
  const body = readFileSync(p, "utf8");
  // Split the page into cards. A card runs from its opening <li class="q-card ...> to the next one.
  const parts = body.split(/<li class="q-card/).slice(1);
  cardsChecked += parts.length;
  for (const part of parts) {
    const id = /\bid="([^"]+)"/.exec(part)?.[1] || "(unknown)";
    const mode = /data-mode="([^"]*)"/.exec(part)?.[1] ?? null;

    if (mode === null) { fail(r, "question card has no mode", `${id} cannot be attempted`); continue; }

    // The answer and the solution live in one collapsed <details>; anything else is a leak.
    const disclose = /<details class="q-disclose([^"]*)"([^>]*)>/.exec(part);
    if (!disclose) fail(r, "answer not behind a disclosure", `${id} has no collapsed q-disclose block`);
    else if (/\bopen\b/.test(disclose[2])) fail(r, "answer shown on load", `${id} has an open q-disclose`);

    const reveal = /<div class="q-reveal([^"]*)"([^>]*)>/.exec(part);
    if (!reveal) fail(r, "no reveal target", `${id} has no q-reveal block`);
    else if (!/\bhidden\b/.test(reveal[2])) fail(r, "answer shown on load", `${id} renders q-reveal unhidden`);

    // data-mark is what the script writes after a check. It must never be in the served HTML.
    if (/\bdata-mark=/.test(part)) fail(r, "answer shown on load", `${id} ships a pre-marked option`);

    // No option may be visually distinguished before an attempt: the whole <ol class="q-opts"> must
    // carry identical styling for every option.
    const optClasses = [...part.matchAll(/class="opt"([^>]*)>/g)].map((m) => m[1]);
    const optTagged = [...part.matchAll(/class="opt ([^"]*)"/g)].map((m) => m[1]);
    if (new Set(optTagged).size > 1)
      fail(r, "answer shown on load", `${id} styles one option differently from the rest`);
    if (optClasses.some((a) => /emerald|rose|green|red|correct/i.test(a)))
      fail(r, "answer shown on load", `${id} marks an option with a verdict colour`);

    // An answer the script cannot check is an answer the reader can never earn.
    const correct = /data-correct="([^"]*)"/.exec(part)?.[1] ?? "";
    if (["single", "multi", "value"].includes(mode) && !correct.trim())
      fail(r, "unanswerable card", `${id} is mode ${mode} with no data-correct`);
    if (mode === "single" && !/^\d+$/.test(correct))
      fail(r, "unanswerable card", `${id} is single-correct but data-correct is "${correct}"`);
    if (mode === "multi" && !/^\d+(,\d+)*$/.test(correct))
      fail(r, "unanswerable card", `${id} is multi-correct but data-correct is "${correct}"`);
    if (mode === "value" && !Number.isFinite(Number(correct)))
      fail(r, "unanswerable card", `${id} is numerical but data-correct is "${correct}"`);

    /* Where the official key accepts more than one answer, the whole accepted set rides on the card.
     * It must parse, it must suit the mode, and our own answer must be among it — otherwise the
     * reader is scored against something the key never allowed. */
    const acceptedRaw = /data-accepted="([^"]*)"/.exec(part)?.[1];
    let acceptedList = null;
    if (acceptedRaw) {
      try { acceptedList = JSON.parse(acceptedRaw.replace(/&quot;/g, '"').replace(/&amp;/g, "&")); }
      catch { fail(r, "alternative answers", `${id} has a data-accepted that does not parse`); }
    }
    if (acceptedList) {
      if (!Array.isArray(acceptedList) || acceptedList.length < 2)
        fail(r, "alternative answers", `${id} carries fewer than two accepted answers`);
      else if (mode === "multi") {
        for (const a of acceptedList)
          if (!Array.isArray(a) || !a.length || !a.every((i) => Number.isInteger(i) && i >= 0))
            fail(r, "alternative answers", `${id} has an accepted option set that is not usable: ${JSON.stringify(a)}`);
        const ours = correct.split(",").filter(Boolean).map(Number).sort((x, y) => x - y).join(",");
        if (!acceptedList.some((a) => [...a].sort((x, y) => x - y).join(",") === ours))
          fail(r, "alternative answers", `${id} does not accept its own data-correct`);
      } else if (mode === "value") {
        for (const a of acceptedList)
          if (typeof a !== "number") fail(r, "alternative answers", `${id} has a non-numeric accepted value`);
        if (!acceptedList.some((a) => Number(a) === Number(correct)))
          fail(r, "alternative answers", `${id} does not accept its own data-correct`);
      } else if (mode === "single") {
        for (const a of acceptedList)
          if (!Number.isInteger(a) || a < 0) fail(r, "alternative answers", `${id} has an unusable accepted option`);
        if (!acceptedList.includes(Number(correct)))
          fail(r, "alternative answers", `${id} does not accept its own data-correct`);
      } else {
        fail(r, "alternative answers", `${id} is mode ${mode} but carries accepted answers`);
      }
    }

    // Options must each carry their own index, or the checker cannot tell them apart.
    const idxs = [...part.matchAll(/class="opt" data-i="(\d+)"/g)].map((m) => Number(m[1]));
    if (["single", "multi"].includes(mode)) {
      const n = (part.match(/class="opt"/g) || []).length;
      if (idxs.length !== n) fail(r, "unanswerable card", `${id} has ${n} options but ${idxs.length} indices`);
      if (new Set(idxs).size !== idxs.length) fail(r, "unanswerable card", `${id} repeats an option index`);
    }

    // The same rule again, this time against the served HTML: whatever the data says, the option the
    // checker accepts must not be the one the source paper failed to print.
    const keyedIdx = new Set(correct.split(",").map((x) => x.trim()).filter(Boolean));
    if (acceptedList && (mode === "multi" || mode === "single"))
      for (const a of acceptedList) for (const i of (Array.isArray(a) ? a : [a])) keyedIdx.add(String(i));
    for (const chunk of part.split(/class="opt" data-i="/).slice(1)) {
      const i = /^(\d+)/.exec(chunk)?.[1];
      const body = chunk.split(/<\/(?:button|label)>/)[0];
      if (i && keyedIdx.has(i) && /is unreadable in the official question paper/.test(body))
        fail(r, "placeholder is the answer", `${id} accepts option ${Number(i) + 1}, which is marked unreadable`);
    }

    // A tooltip would hand the answer over without an attempt.
    if (/class="opt"[^>]*\stitle="/.test(part))
      fail(r, "answer shown on load", `${id} puts a tooltip on an option`);
  }
}
if (answerPages.length) console.log(`solved-pyq pages: ${cardsChecked} question card(s) checked for answer leakage`);

/* ---------- 7. Test simulator: an empty room ---------------------------------------------------
   The simulator draws its paper in the browser, so the page that is served must contain no question
   and no answer at all — not the text, not an option, not a correct index, not a verdict mark. If
   any of that is ever rendered at build time, a reader could read the answers out of the HTML
   before the clock starts. The pool JSON is a different matter: it has to carry answers for the
   marking to work offline, and it is not the visible UI. */
const simPages = distFiles.filter((p) => /[\\/]test-simulator[\\/]/.test(p) && p.endsWith(".html"));
let simChecked = 0;
for (const p of simPages) {
  const r = rel(p);
  const html = readFileSync(p, "utf8");
  simChecked++;
  const forbidden = [
    [/data-correct=/, "ships a data-correct attribute"],
    [/data-accepted=/, "ships an accepted-answer list"],
    [/data-mark="[a-z]/, "ships a pre-marked option"],
    [/class="opt-picked"/, "ships an option already chosen"],
    [/<ol[^>]*class="[^"]*q-opts/, "ships rendered options"],
  ];
  for (const [re, why] of forbidden)
    if (re.test(html)) fail(r, "simulator leaks an answer", `${r} ${why}`);
  // The runner must also keep itself out of the index: a half-finished paper is not a page.
  if (/[\\/]run[\\/]/.test(p) && !/name="robots" content="noindex/.test(html))
    fail(r, "simulator indexed", `${r} is a test runner without noindex`);
}
if (simPages.length) console.log(`test simulator: ${simChecked} page(s) checked — no question or answer is rendered at build time`);

/* ---------- report --------------------------------------------------------------------------- */
console.log(`audit: ${allFiles.length} files (${repoFiles.length} repo, ${distFiles.length} dist)`);
if (failures.length) {
  console.error(`\nAUDIT FAILED — ${failures.length} problem(s):\n`);
  const seen = new Map();
  for (const f of failures) {
    const k = `${f.file}|${f.rule}`;
    if (seen.has(k)) { seen.get(k).n++; continue; }
    seen.set(k, { ...f, n: 1 });
  }
  for (const f of seen.values()) console.error(`  ${f.file}\n    ${f.rule}: ${f.detail}${f.n > 1 ? ` (and ${f.n - 1} more)` : ""}`);
  process.exit(1);
}
console.log("audit passed: nothing from the private platform reaches the public site.");
