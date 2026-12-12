# Syllabus scope

Which chapters each exam actually asks, what that was checked against, and when. Scoping decides
what the formula sheets cover, which chapters the charts and the "chapters to cover" figure use, and
what the test simulator is allowed to draw — so it is a claim about accuracy and is recorded here
rather than carried in someone's head.

The site never silently deletes a chapter that has been dropped. Its old questions stay on their own
pages and keep their place in the weightage table, marked **outside syllabus**, with a note saying
how many questions in that table came from dropped chapters. They are left out of the charts, the
coverage figure and the simulator.

---

## JEE Main — verified 12 December 2026

Checked chapter by chapter against the official syllabus PDF the NTA links as **Syllabus** from
<https://jeemain.nta.nic.in/> (the document is headed "Syllabus for JEE (Main) - 2027").

The document's Paper 1 units are: Mathematics 1–14, Physics 1–20, Chemistry 1–20. Our ten chapters
marked outside syllabus are absent from it, confirmed by searching the extracted text:

| Chapter | In the official 2027 syllabus |
|---|---|
| Mathematical reasoning / logic | absent — Maths ends at Unit 14, Trigonometry |
| Communication systems | absent — Physics has no such unit; "communication" does not occur |
| States of matter (gases & liquids) | absent |
| Surface chemistry, adsorption & colloids | absent |
| Solid state | absent |
| Hydrogen | absent as a unit (the word occurs only inside organic topics) |
| s-block elements | absent |
| Metallurgy / isolation of elements | absent |
| Environmental & green chemistry | absent (the word occurs once, about chloroform and DDT) |
| Polymers | absent as a unit (the word occurs only in alkene/alkyne polymerisation) |
| Chemistry in everyday life | absent |

Physics **Electronic Devices** (Unit 19) and **Experimental Skills** (Unit 20) *are* in the
syllabus, so our semiconductor and experimental-skills chapters stay in scope.

Eighteen published questions sit in those dropped chapters, all from 2021–2023 papers.

## JEE Advanced — not verified

IIT Delhi is the organising institute for JEE (Advanced) 2027 and its syllabus page
(<https://jeeadv.ac.in/syllabus.html>) said "Coming soon" when this was last checked
(12 December 2026). The archived copy of the previous page could not be retrieved either. Scoping
therefore follows the earlier syllabus and the site says so on every page that depends on it.

**To do when the 2027 syllabus appears:** read it, fill in a table like the one above, update
`SYLLABUS.adv` in `src/lib/site.mjs` with the date, and correct any chapter whose scope changed.

## MHT-CET — not verified

Follows the State CET Cell's syllabus (<https://cetcell.mahacet.org/>), which tracks the Maharashtra
State Board curriculum. Not yet checked against the official document; the site says so.

---

## How to change scoping

Chapter scope lives in the extracted content (`content/pyq/<exam>.json`, `inSyllabus`, and the
`exams` tags in `content/taxonomy.json`), which comes from the private platform and is **read-only
from this repo**. Change it there, re-run `npm run extract`, and rebuild. The only thing that is
edited here is `SYLLABUS` in `src/lib/site.mjs`: the note and the date the exam was last checked.
