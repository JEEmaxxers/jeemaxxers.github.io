# Publish report

What this public site contains, what was deliberately left out, and every judgement call made along the
way. Written to be audited: if you want to check a claim, `npm run audit` enforces most of them
mechanically, and `scripts/extract.mjs` is the only code that ever reads the private platform.

Generated from the extract run recorded in `content/extract-report.json`.

## 1. What is published

| Zone | Content | Counts |
| --- | --- | --- |
| Formulas | Formula sheets written for the private platform: the formula, its symbol meanings, and a note on when it applies. Scoped per exam from the syllabus taxonomy. | 677 formulas across 85 chapters |
| Concepts | Original explanatory prose per chapter, including hand-written inline SVG diagrams. | 77 pages |
| PYQ analysis | Aggregate numbers only: per-chapter question counts, marks, share of paper, questions per paper, year-by-year share, subject split, cumulative-coverage curves, risers and fallers, and my own strategy text. | 82 / 82 / 75 chapter rows for JEE Main / Advanced / MHT-CET |
| Site | Home, three exam hubs, about page, sitemap, robots.txt. | 324 pages total |

Paper counts (13 / 20 / 15) and total question counts (1020 / 1058 / 437) are published as bare numbers.
No paper is identified.

## 2. What is never published

Nothing below reaches `content/`, so nothing below can reach the built site.

- Question text, options and figures, in any form or at any size.
- Official answer keys, and every answer derived from them.
- Worked solutions.
- Paper PDFs, page renders, image cut-outs and text-recognition output.
- Paper identifiers and paper titles, including in URLs, filenames and alt text.
- The private platform's practice-test zone and its runner.
- The private platform's excluded-material and staging trees, in full.
- Any third-party material, and any verbatim syllabus or brochure text.

## 3. Pages and blocks stripped

**77 of 77 concept pages had a section removed.** Every concept page in the private platform ends with a
`Worked examples` section: two exam-style problems with full solutions. Three reasons they are gone:

1. A solution is question-derived material, which rule 3 forbids outright.
2. At least one of those problems turned out to be a real past question restated with the numbers
   changed — the safety audit caught it on the mathematics relations-and-functions page, a 12-word
   match against a 2026 JEE Main question. Where one was restated, others may be, and a changed number
   defeats text matching. So the section goes from every page rather than the ones that happened to trip
   a check.
3. The section is always the last one on the page and is cleanly delimited by its heading, so removing
   it is the "strip the block" branch of rule 4, not the "exclude the page" branch.

The teaching prose above it — definitions, derivations, traps, diagrams — is untouched. **No concept page
was excluded entirely**, and after stripping, the extractor re-checks each page for leftover question or
solution markers and would drop any page that still had one. None did.

## 4. Judgement calls, all made in the direction of publishing less

- **Aggregate answer statistics excluded.** The private per-exam data holds an `answers` block —
  correct-option position counts, numeric-answer buckets, bonus counts. These are statistics, not
  answers, and would have made good content. They are nonetheless computed from official answer keys, so
  they are out.
- **Paper identifiers and titles excluded.** Showing *which* papers back a number would be more
  transparent, but a paper identifier is a key into the private platform's question store. Only counts
  are published.
- **Per-question rows excluded.** The private data has one row per question (paper, number, topic,
  source, confidence). Everything published is aggregated from those rows; no row is published.
- **One canonical URL per concept page.** Concept prose is identical for all three exams, so each page
  is published once at `/concepts/<id>` and linked from each exam hub, rather than duplicated at three
  per-exam URLs. Formula chapter pages *are* per-exam, because their content genuinely differs — the
  syllabus scope and the per-formula exam tags select different formulas.
- **Out-of-syllabus chapters are named, not filled.** A chapter outside an exam's syllabus is listed by
  name so the reader knows it was considered, with no formulas or numbers.
- **Unverified syllabus mapping is labelled, not hidden.** Every formulas page carries "Syllabus mapping
  being verified for 2027." and every analysis page carries "Approximate, based on topic tagging."
- **Own-prose coincidences accepted.** The audit flags 12-word sequences that appear both on a public
  page and in my own private worked solutions. One survives: a sentence about distillation under reduced
  pressure on the chemistry purification page. It is my own writing in both places and a standard
  statement of a standard method, so it stays. The audit reports these rather than failing on them, and
  fails outright if such a run reaches 20 consecutive words, which would mean a solution block had been
  pasted in. Question-text overlap, by contrast, fails the build at 12 words with no threshold.

## 5. How the audit works

`npm run audit` runs over the repository and, after a build, over `dist/` as well. It is a required step
in CI before the build and again after it. It fails on:

1. **File types.** Any PDF. Any image file outside a two-entry allowlist (the site icon). Every chart on
   the site is inline SVG generated at build time, so there are no chart files and no image pipeline.
2. **Structural names.** Regular expressions for the private repository name, the author's other account
   handle, the author's surname, the excluded-material and staging trees, the practice-test zone,
   text-recognition artefacts, private data paths, paper identifiers, page-render filenames, cut-out
   directories, private field names, answer-key filenames, absolute Windows paths and absolute Unix home
   paths. These are structural names, not ordinary English: the about page is free to say that answer
   keys are not published.
3. **Identity.** Any email address other than the publishing account's GitHub noreply address.
4. **Text overlap.** Every 12-word sequence of visible text on every built page, and every line of
   `content/`, checked against an index built from the private question store.

The audit holds itself to its own rules: the three identity needles are assembled from fragments at
runtime so that `scripts/audit.mjs` does not itself contain the private repository name, the other
account handle, or a surname. There is no exemption list for identity checks.

### Why a hash index is committed

`scripts/question-shingles.json` is committed so CI can run the overlap check without access to the
private platform. It contains **no text**. For every 12-word window of every private question and
solution it stores a salted SHA-256 hash truncated to 64 bits, sorted, with the word order and the words
themselves discarded. It can answer "have I seen this exact 12-word sequence?" and nothing else; it
cannot be read back into questions. The file is regenerated by `scripts/make-shingles.mjs`, which is the
only other script that reads the private platform.

## 6. Privacy

- The private platform's location is never stored in this repository. `scripts/extract.mjs` and
  `scripts/make-shingles.mjs` read it from the `JEEMAX_SOURCE` environment variable, and `content/` is
  committed so that neither script needs to run in CI.
- No tokens, keys or credentials are stored in this repository.
- The only email address anywhere in the repository is the publishing account's GitHub noreply address.
- No real name, no personal email, no local filesystem path.
