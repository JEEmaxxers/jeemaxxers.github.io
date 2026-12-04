# JEE MAXXERS — public site plan

Public, static, free-forever site built from a private study platform. This file records exactly which
private source files feed which public pages, and what is deliberately left behind.

- **Private source (read-only):** a local working platform. Never modified by this repo; no git command is
  ever run there. This repo copies nothing but the fields listed below.
- **Public target:** this repo → GitHub Pages at <https://jeemaxxers.github.io>.
- **Brand:** JEE MAXXERS · "Data-driven JEE prep." · YouTube <https://www.youtube.com/@JEEmaxxers>

## 1. Allowlist — what may be published

| # | Source (private) | Fields taken | Public destination |
|---|---|---|---|
| A | `app/data/formulas/{phy,che,mat}.txt` | formula TeX, symbol list, note, `@scope` tags, chapter + sub-heading structure | `/<exam>/formulas`, `/<exam>/formulas/<chapter>` |
| B | `app/data/taxonomy.json` | subject → unit → chapter ids, names, `exams` tags | navigation, scoping, chapter titles everywhere |
| C | `app/data/concepts/pages/*.md` (77) | front-matter `title`, `chapter`, `summary`; body markdown incl. inline SVG | `/concepts/<id>` (canonical), listed per exam |
| D | `app/data/concepts/index.json` | `id`, `title`, `chapter`, `exams`, `summary` only | concept indexes |
| E | `app/data/<exam>/pyq.json` → `chapters` | per chapter: name, unit, subject, `inSyllabus`, `n`, `marks`, `share`, `marksShare`, `perPaper`, `papers` (a count), `byYear`, `shareByYear` | `/<exam>/pyq-analysis`, `/<exam>/pyq-analysis/<subject>` |
| F | `app/data/<exam>/pyq.json` → `years`, `recentYears`, `totals.questions`, count of `papers` | header counts, "based on N questions across M papers" | analysis pages |
| G | `app/data/<exam>/pyq.json` → `schemes` | question-type composition (type, marks, count) — aggregate only | analysis pages |
| H | `app/data/chapter-effort.json` | effort 1–3 per chapter | high-yield / low-effort sorting on analysis pages |

Everything published under A, C and E–H is the author's own writing or the author's own tabulation of
chapter counts. No official text is reproduced.

## 2. Denylist — never published, at any size

- Question images and their cut-outs, paper PDFs, page renders and text-recognition output, plus the
  private repo's excluded-material and staging trees in full.
- Question text, options, official answer keys, derived answers, worked solutions
  (`app/data/*/solutions/**`, `app/data/*/papers/*.json`).
- The private platform's practice-test zone and its runner entirely.
- `pyq.json` → `questions[]` (per-question rows: paper id, question number, topic, source, confidence) and
  `answers` (correct-option position counts, numeric-answer buckets, bonus count — these are derived from
  official answer keys).
- Paper ids and paper titles. Only counts of papers per exam/year are published.
- Verbatim syllabus or brochure text. `SYLLABUS-TO-VERIFY.md` is private and is not published; only the
  short "being verified" label it justifies appears publicly.
- Absolute paths, the private repo name, account names, personal names and email addresses.

## 3. Pages

| Route | Content | Count |
|---|---|---|
| `/` | tagline, what the site is, exam picker, YouTube link | 1 |
| `/about` | what this is, how the data was produced (in words), accuracy disclaimer, error reporting | 1 |
| `/jee-main`, `/jee-advanced`, `/mht-cet` | exam hub: three zones + headline numbers | 3 |
| `/<exam>/formulas` | chapter index by subject → unit | 3 |
| `/<exam>/formulas/<chapter>` | one chapter's formulas, grouped by sub-heading, KaTeX-rendered | ~215 |
| `/<exam>/concepts` | concept index for that exam | 3 |
| `/concepts/<id>` | one concept page (canonical, shared by exams that include it) | 77 |
| `/<exam>/pyq-analysis` | overall weightage, top chapters, trend charts, strategy notes | 3 |
| `/<exam>/pyq-analysis/<subject>` | per-subject chapter table + per-chapter trend | 9 |

Concept pages are published once at a canonical URL rather than three times per exam: the prose is
identical for every exam, and three copies would be duplicate content. Formula chapter pages *are*
per-exam because the formula set is scoped per exam.

## 4. Labels required on the public site

- Formulas pages: "Syllabus mapping being verified for 2027."
- PYQ analysis pages: "Approximate, based on topic tagging."
- `/about`: states that answers, solutions and question papers are deliberately not published.

## 5. Build pipeline

1. `npm run extract` — `scripts/extract.mjs` reads **only** the allowlisted paths above and writes
   `content/*.json` + `content/concepts/*.md`. It strips every non-allowlisted field, and refuses to write a
   concept page that contains an image reference, a paper id or question-like markers.
2. `npm run build` — Astro + Tailwind, fully prerendered; KaTeX renders math to HTML at build time; charts
   are inline SVG generated at build time. No client-side rendering of main content.
3. `npm run audit` — `scripts/audit.mjs`, also a required CI step before deploy. Fails the build on any
   denylisted artefact, path, identifier or text overlap with the private question data.
4. GitHub Actions: install → extract → audit → build → audit `dist/` → deploy to Pages.

## 6. SEO

Unique title + meta description per page, canonical URL, Open Graph, `@astrojs/sitemap`, permissive
`robots.txt`, semantic headings, alt text on every generated chart, Google Search Console verification
placeholder in the base layout.
