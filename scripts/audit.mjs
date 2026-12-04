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
const IMAGE_ALLOWLIST = new Set(["public/favicon.svg", "dist/favicon.svg"]);
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".tif", ".tiff", ".svg", ".ico", ".avif"]);
for (const p of allFiles) {
  const r = rel(p), ext = extname(p).toLowerCase();
  if (ext === ".pdf") fail(r, "pdf file", "PDFs are never published");
  if (IMAGE_EXT.has(ext) && !IMAGE_ALLOWLIST.has(r)) fail(r, "image file", `${ext} outside the image allowlist`);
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
const EMAIL_OK = new Set(["364752399+JEEmaxxers@users.noreply.github.com"]);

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

  const targets = [...distFiles.filter((p) => p.endsWith(".html")),
                   ...repoFiles.filter((p) => rel(p).startsWith("content/"))];
  let checked = 0, grams = 0;
  for (const p of targets) {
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
              `against ${qset.size.toLocaleString("en-IN")} question + ${pset.size.toLocaleString("en-IN")} prose sequences`);
  if (notes.length) {
    console.log(`
${notes.length} own-prose coincidence(s) under ${PROSE_FAIL_WORDS} words (reported, not failures):`);
    for (const n of notes) console.log(`  ${n}`);
    console.log("");
  }
}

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
