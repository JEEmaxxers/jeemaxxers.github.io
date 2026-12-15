# Solved PYQs — batch report

**Batch 1: JEE Main 2026 — 9 papers, 675 questions. Complete.**

**Batch 2: JEE Main 2021, 2022, 2024, 2025 — 4 papers, 345 questions. Complete.**

**Batch 3: JEE Advanced 2022–2026 — 10 papers, 510 questions. Staged; the
transcription runs chapter by chapter, as before.**

Everything under `content/solved-pyq/` is typed from scratch. Question text and
options are retyped, every answer is derived here independently *before* the
official key is consulted, every solution is written here, and every figure is
redrawn as generated SVG. No image, crop or PDF page from the private platform
is used anywhere, and no third-party solution was consulted.

---

## 1. Counts

### Batch 1

| | Questions |
| --- | ---: |
| In the batch | 675 |
| **Published** | **669** |
| Held (not published) | 6 |
| Not yet transcribed | 0 |

| | Physics | Chemistry | Mathematics | Total |
| --- | ---: | ---: | ---: | ---: |
| Published questions | 222 | 222 | 225 | 669 |
| Subtopics used | 77 | 72 | 68 | 217 |
| Patterns used | 194 | 175 | 163 | 532 |

### Batch 2 (complete)

| | Questions |
| --- | ---: |
| In the batch | 345 |
| **Published** | **336** |
| Held (not published) | 9 |
| Not yet transcribed | 0 |

| | Physics | Chemistry | Mathematics | Total |
| --- | ---: | ---: | ---: | ---: |
| Published questions | 112 | 109 | 115 | 336 |
| Subtopics used | 70 | 70 | 62 | 202 |
| Patterns used | 107 | 100 | 105 | 312 |

Most batch-2 questions reuse subtopics and patterns that batch 1 already
created; the figures above count what batch 2 actually touches, not what it
adds.

Every per-chapter row in section 2 was recomputed from the records themselves in
this pass rather than carried forward. Five rows had drifted: Alcohols, Phenols &
Ethers, Aldehydes, Ketones & Carboxylic Acids, Redox Reactions & Electrochemistry
and Binomial Theorem each listed one pattern more than the records use, and
Haloalkanes & Haloarenes listed one subtopic and one pattern more. The question
counts were right throughout; only the taxonomy columns had gone stale.

### Batch 3 (JEE Advanced 2022–2026, in progress)

| | Questions |
| --- | ---: |
| In the batch | 510 |
| **Published** | **137** |
| Held (not published) | 0 |
| Not yet transcribed | 373 |

Ten papers: 2022, 2023, 2024, 2025 and 2026, Paper 1 and Paper 2. Every question
not yet reached is staged as a held stub carrying only what a machine can know
for certain — sitting, question number, subject, chapter, format, the official
key, and the marking scheme of its own section (section 8).

**Chapters finished**

| Chapter | In chapter | Published | Held | Subtopics | Patterns |
| --- | ---: | ---: | ---: | ---: | ---: |
| Chemistry — Aldehydes, Ketones & Carboxylic Acids | 20 | 20 | 0 | 3 | 14 |
| Mathematics — Definite Integration & Area Under Curves | 16 | 16 | 0 | 4 | 11 |
| Chemistry — p-Block Elements (Groups 13–18) | 16 | 16 | 0 | 4 | 13 |
| Mathematics — Conic Sections | 15 | 15 | 0 | 4 | 13 |
| Physics — Electrostatics | 15 | 15 | 0 | 4 | 15 |
| Mathematics — Limits, Continuity & Differentiability | 14 | 14 | 0 | 2 | 16 |
| Mathematics — Probability | 14 | 14 | 0 | 5 | 12 |
| Physics — Rotational Motion | 14 | 14 | 0 | 3 | 12 |
| Mathematics — Matrices & Determinants | 13 | 13 | 0 | 3 | 8 |

The one question that had no transcription at all, `jee-advanced-2022-p1-q44`,
is now published: its crop was blank because of the pipeline's `deblue` step,
and re-cropping the archive's own page render brought the stem back in full. The
chapter is complete at 20 of 20. The three questions held in the first pass
of this chapter, each because the official key accepts two different answers, are
now published: the checker accepts any accepted answer (section 9).

**Definite integration — all 16 published, every official answer matched**

Ten of the sixteen carry an official key, and our derivation agrees with all
ten. The other six sit in sections where the published key has no entry for
them (2024 Paper 2 Q16 and Q17, 2026 Paper 2 Q16 and Q18 among them); those
four are published with our own worked answer and the card says so, carrying
**Derived — verify** instead of **Official key**. `patch.mjs` gained an
`answer_source` field for exactly this: an answer that is ours should never be
dressed as the examiner's.

Four new subtopic clusters were not needed — the chapter's five existing
subtopics held — but seven new patterns were, and they say something about how
this chapter is examined. Three of the sixteen are not integration questions at
all: one is a Riemann sum in disguise, one is an intermediate-value argument
about two areas, and one is the area under a chain of straight lines, which is
four triangles. Two more are settled by the sign of the integrand and by
recognising a semicircle under a square root. Only five of the sixteen are
solved by the symmetry properties the chapter is named for.

**p-block — all 16 published, every official answer matched**

Sixteen questions across the ten papers, and our derivation agrees with the key
on every one of them. Three are keyed to accept more than one answer and are
published under the rules in section 9: the moles of HF from hydrolysing a
xenon fluoride (the key credits 2, 4 and 6, because the question fixes neither
the ratio nor the temperature); which reagents give boron nitride with ammonia
(the key credits both with and without elemental boron, which needs about
1200 °C); and the fluorination of PCl₅, where the key credits two different
single options.

That last one exposed a real defect. The key for a single-correct question that
credits two options reached the stub as one multi-answer — a card that would
have asked a reader to tick both. `patch.mjs` now takes an `accepted_answers`
field, so such a key is recorded as what it says: either option is credited, the
checker accepts either, and our own derivation is the one the solution explains.
Two more questions in the archive carry the same shape and are still held:
`jee-advanced-2026-p1-q20` and `jee-main-2025-04-08-s2-q55`. They get the same
treatment when their chapters come up.

**Two blank crops recovered.** `jee-advanced-2022-p1-q41` and `-q48` had crops
that were all but empty — the pipeline's `deblue` step had wiped the text on
those two pages. Re-cropping the same rectangles from the archive's own page
renders brought both back in full, which is how a numerical question and a
four-option multi-correct that were about to be written off as unreadable are
published instead. `jee-advanced-2022-p1-q44` was recovered the same way in the
same session, which closes the carbonyls chapter at 20 of 20.

**Conics — all 15 published, every official answer matched**

Fifteen questions, fourteen of them officially keyed, and the derivation agrees
with all fourteen; the fifteenth (2026 Paper 2 Q17) has no key entry and is
published as **Derived — verify**. Four of the chapter's existing patterns took
a question each without any new tagging, which is the first sign that the
taxonomy is beginning to settle: the common tangent to two curves, the normal
through a given point, eliminating a parameter from a family of lines, and one
conic's data defining another.

Nine patterns were new. The one that repeats, `chord-of-contact-then-work-in-the-triangle`,
covers both questions that start from tangents drawn to a parabola from an
outside point — one asking for feet of perpendiculars, the other for an
orthocentre — and it is a fair summary of how the chapter is examined: the
conic gets you two or three points, and the rest is ordinary coordinate
geometry. The 2022 hyperbola question is the exception worth studying, since
the reflection property and the cosine rule between them make the position of
the point drop out entirely.

The crops for 2022 Paper 1 Q13 and Q18 were blank, like the p-block pair, and
were recovered the same way.

**Electrostatics — all 15 published, every official answer matched**

Fifteen questions, every one of them officially keyed, and the derivation
agrees with all fifteen. One of them, 2026 Paper 2 Q8, is the fourth question
in this batch whose key credits more than one answer: it accepts (B) and (D)
together or (D) alone, and our own derivation — the field spins the dipole up
and then, switched off, leaves it spinning at constant rate — gives (B) and
(D), which the key credits. The card says so.

Nine of the fifteen carry a figure, and none of the archive's crops could be
used for one: a question image is a page from the paper, and copying it would
put the paper's own typesetting on the site. The figures are drawn instead —
plain SVG generated from coordinates computed for each one (a regular hexagon
with its six perpendiculars, a cone capped by a hemisphere, two coaxial
cylinders in cross-section, six parallel sheets, four pairs of dipoles, and so
on), stroked in `currentColor` so they follow the page's light and dark theme.
The audit already refuses `<image>`, base64 and `xlink:href` inside a question
SVG, so a hand-drawn vector figure is the only kind that can reach a page.

Twelve patterns were new and three existing ones took a question each. Two of
the three say something about how this chapter is set: `flux-from-enclosed-charge`
covers both the cone-and-hemisphere question of 2022 and the cylinder question
of 2024, and in both the answer is a solid angle and nothing else — no radius,
no height, no integral. The deeper common thread across the chapter is that
five of the fifteen are settled by superposition applied *backwards*: a
configuration with one charge changed is a symmetric configuration plus a
single charge, a stack of sheets is a running total, a locus condition is one
algebraic identity with the parameter left symbolic.

A second data defect of the same shape as the p-block one surfaced here and is
now fixed in `scripts/solved-pyq/patch.mjs`: a stub built from the key table
alone can carry an accepted answer with no text, because the options did not
exist when the stub was made. The build refused to publish it, correctly. The
patch step now fills that text in from the options once they arrive, so the
card can name each answer the key credits.

**Limits and continuity — all 14 published, every official answer matched**

Twelve of the fourteen are officially keyed and the derivation agrees with all
twelve. The other two have no key entry (2022 Paper 1 Q2 and 2025 Paper 1 Q11,
both numericals) and are published as **Derived — verify**: $0.5$ for the first,
where the ratio of two logarithms swallows the constant $\sqrtlpha$ and the
inner limit is $2$ whatever $lpha$ is, and $2.4$ for the second, where
matching the $x$ and $x^3$ coefficients gives $lpha = 24/5$ and
$eta = -12/5$.

The crop for 2022 Paper 1 Q2 was blank — the same `deblue` defect — and was
recovered from the archive's page render, as in the two earlier chapters.

Eight patterns were new and three existing ones took a question each. Two
chapter-wide habits stand out. First, almost every "how many points" question
is settled by discarding what cannot matter before doing any calculus: in the
2024 Paper 2 numerical, three positive factors (an exponential, $2 + \sin x$,
and a quadratic with negative discriminant) come off and leave one monotone
polynomial with exactly one root; in the 2026 Paper 2 numerical, the
greatest-integer factor's 53 jump points lose exactly the five where the other
factor vanishes. Second, where a bounded factor keeps oscillating — $\sin(x^2)$
as $x 	o \infty$ — the limit is zero precisely when the envelope is, since the
oscillating factor reaches $\pm 1$ along a sequence; that is the whole of the
2024 Paper 2 multi-correct, and it is the step most solutions skip.

**Probability — all 14 published, every official answer matched**

Nine are officially keyed and the derivation agrees with all nine; the other
five have no key entry and are published as **Derived — verify** (2022 Paper 1
Q3, the two 2023 Paper 2 grid questions, 2025 Paper 2 Q11 and 2026 Paper 2
Q11). Two of those five were checked a second way: the lattice-point count and
the triangle count in 2023 Paper 1 Q6 were reproduced by enumeration, and the
$inom{12}{3} = 220$ that comes out of it is the denominator printed in all
four options, which is a strong confirmation that the point set is right.

2025 Paper 1 Q2 is the question of the chapter, and it turns on reading rather
than algebra. The event $V$ is worded "$S_1$ can solve the problem, **given
that** neither $S_2$ nor $S_3$ can" — a conditional probability, so
$P(V) = p_1$ and the answer is $13/36$. Read it instead as the joint event
$S_1\cap S_2'\cap S_3'$ and the same working gives $19/60$, which is also on
the option list. Our derivation first took the joint reading, the key read-back
caught the disagreement, and re-reading the wording settled it for the official
answer; the published solution now shows both readings and says which words
decide it. That is the clearest argument yet for the key read-back step: the
derivation was internally consistent and still wrong.

Two crops in this chapter (2022 Paper 1 Q3 and Q16) were blank from the
`deblue` defect and were recovered from the archive's page renders.

Ten patterns were new; three questions reused existing ones. The chapter's
recurring move is refusing to compute a distribution: the grid expectation is
an average degree (every friendship counted twice, $168/49$), the two-player
duel depends only on wins against losses with the symmetry
$P(	ext{more wins}) = P(	ext{more losses})$ doing half the work, and the
bookshelf mean is one small table rather than a hypergeometric identity.

**Rotational motion — all 14 published, every official answer matched**

Twelve are officially keyed and the derivation agrees with all twelve; the two
2026 Paper 2 paragraph questions have no key entry and are published as
**Derived — verify**.

The key read-back earned its place again on 2026 Paper 1 Q1. Two small disks
roll in opposite directions around a large one, and our first answer stopped at
a relative rotation of $2\pi - \Delta	heta$ — the angle that brings the two
*centres* together. The key is the option with $2\pi - 2\Delta	heta$: the
disks are in contact when their centres are $\Delta	heta$ apart again, not
coincident, so the gap has to be closed twice over. The wrong reading is itself
one of the four options, which is how the question is built; the published
solution names the trap.

Nine figures in this chapter are drawn from computed coordinates — the sphere
with its couple on the incline, the disk rolling on the rim of another, the
annular disk struck at height $h$, the motor-driven pair of discs, the rod on
its string in top view, the two small disks on the large one, the cylinder at
the edge, the four rod frames of the matching question, and the pivoted disk
struck by a particle. None is traced from a paper.

The chapter's recurring move is refusing to treat an impulse as doing one job.
The same blow fixes $v_{	ext{cm}} = J/m$ and $\omega = Jd/I_{	ext{cm}}$ at
once, and every numerical answer in the set — the height that starts pure
rolling, the point on the rod that lets the string stay taut, the number of
turns a tossed coin makes — comes from setting those two against a third
condition. Twelve patterns were new; two were used twice.

**Matrices and determinants — all 13 published, every official answer matched**

All thirteen are officially keyed and the derivation agrees with all thirteen;
nothing is held and nothing is published as Derived — verify.

The chapter is unusually uniform in method. Four of the thirteen turn on
splitting a matrix as $I + N$ with $N^2 = O$, which makes $M^{k} = I + kN$ and
reduces a $26$th or $2022$nd power to one multiplication; two more are
consistency questions settled by writing the third row as a combination of the
first two and comparing right-hand sides; two are counting questions where the
determinant collapses to $ad - bc$ or to a sum of two independent small pieces,
so the count is done on the pieces rather than on the matrices.

The two 2026 multi-correct questions are the ones worth the time. Paper 1 Q8
hides a perfect square — the coefficient determinant of its last statement is
$t^2 + 52t + 676 = (t+26)^2$, which is why it is non-zero for every positive
$t$. Paper 2 Q9 reads a $2	imes2$ matrix as a Möbius map: $ST$ has order $6$,
so $(ST)^2 = (ST)^m$ needs only $6 \mid (m-2)$, and $m = 14$ is the
counterexample that makes the "multiple of $8$" statement false.

No figures were needed. Eight patterns were new; five questions reused existing
ones.

### Combined

1142 published, 15 held, 373 still to transcribe, of 1530 questions across the
three batches. Every JEE Main question in the archive has been worked through;
JEE Advanced is under way, one chapter at a time.
Built site: 739 pages. `node scripts/audit.mjs` passes in full (repo and dist).
0 KaTeX render errors in `dist/`. Every internal link resolves
(`node scripts/linkcheck.mjs`). All 15 held questions confirmed absent from
`dist/`.

---

## 2. Per-chapter breakdown

### Batch 1 — Physics — 222 questions, 77 subtopics, 194 patterns

| Chapter | Questions | Subtopics | Patterns |
| --- | ---: | ---: | ---: |
| Ray Optics & Optical Instruments | 15 | 5 | 10 |
| Wave Optics | 13 | 5 | 7 |
| Atoms & Nuclei | 11 | 4 | 8 |
| Mechanical Properties of Solids (Elasticity) | 11 | 4 | 9 |
| Semiconductor Electronics | 11 | 3 | 8 |
| Electrostatics: Charges, Field, Gauss's Law, Potential | 10 | 4 | 10 |
| Fluids: Pressure, Flow, Viscosity, Surface Tension | 10 | 4 | 8 |
| Kinematics (1D, 2D, Projectile, Relative Motion) | 10 | 3 | 8 |
| Magnetic Effects of Current | 10 | 3 | 10 |
| Current Electricity | 9 | 3 | 8 |
| Dual Nature of Radiation & Matter | 9 | 3 | 7 |
| Electromagnetic Induction | 9 | 3 | 9 |
| Units, Dimensions & Errors | 9 | 3 | 9 |
| Laws of Motion & Friction | 8 | 3 | 7 |
| Rotational Motion | 8 | 3 | 8 |
| Thermodynamics | 8 | 3 | 8 |
| Capacitors & Dielectrics | 7 | 3 | 7 |
| Electromagnetic Waves | 7 | 2 | 7 |
| Experimental Skills & Measuring Instruments | 7 | 2 | 7 |
| Kinetic Theory of Gases & Radiation | 7 | 2 | 6 |
| Oscillations (SHM) | 7 | 2 | 7 |
| Work, Energy & Power | 7 | 2 | 7 |
| Alternating Current | 5 | 2 | 5 |
| Gravitation | 5 | 2 | 5 |
| Centre of Mass, Momentum & Collisions | 3 | 1 | 3 |
| Magnetism & Matter | 2 | 1 | 2 |
| Thermal Properties: Expansion, Calorimetry, Heat Transfer | 2 | 1 | 2 |
| Waves & Sound | 2 | 1 | 2 |

### Batch 1 — Chemistry — 222 questions, 72 subtopics, 175 patterns

| Chapter | Questions | Subtopics | Patterns |
| --- | ---: | ---: | ---: |
| Coordination Compounds | 15 | 5 | 8 |
| Chemical & Ionic Equilibrium | 15 | 5 | 9 |
| Amines & Nitrogen Compounds | 14 | 4 | 8 |
| Biomolecules | 13 | 4 | 9 |
| d- and f-Block Elements | 13 | 5 | 8 |
| Chemical Kinetics | 13 | 5 | 10 |
| Atomic Structure | 12 | 3 | 9 |
| Purification, Estimation & Tests of Organic Compounds | 12 | 5 | 7 |
| Chemical Thermodynamics | 12 | 3 | 7 |
| Hydrocarbons | 11 | 3 | 8 |
| Chemical Bonding & Molecular Structure | 10 | 3 | 10 |
| General Organic Chemistry (Electronic Effects, Intermediates, Nomenclature) | 10 | 4 | 10 |
| Redox Reactions & Electrochemistry | 10 | 3 | 9 |
| Solutions & Colligative Properties | 10 | 3 | 9 |
| Some Basic Concepts (Mole Concept, Stoichiometry) | 9 | 2 | 9 |
| Classification of Elements & Periodicity | 9 | 2 | 9 |
| Aldehydes, Ketones & Carboxylic Acids | 8 | 3 | 9 |
| p-Block Elements (Groups 13–18) | 8 | 3 | 8 |
| Haloalkanes & Haloarenes | 7 | 3 | 7 |
| Alcohols, Phenols & Ethers | 5 | 2 | 6 |
| Qualitative Analysis & Salt Identification | 4 | 1 | 4 |
| Isomerism & Stereochemistry | 2 | 1 | 2 |

### Batch 1 — Mathematics — 225 questions, 68 subtopics, 163 patterns

| Chapter | Questions | Subtopics | Patterns |
| --- | ---: | ---: | ---: |
| Definite Integration & Area Under Curves | 25 | 5 | 10 |
| Three-Dimensional Geometry (Lines & Planes) | 17 | 4 | 9 |
| Matrices & Determinants | 17 | 6 | 11 |
| Sequences & Series | 16 | 5 | 9 |
| Conic Sections (Parabola, Ellipse, Hyperbola) | 15 | 4 | 8 |
| Differential Equations | 12 | 4 | 7 |
| Permutations & Combinations | 11 | 4 | 10 |
| Circles | 10 | 3 | 9 |
| Limits, Continuity & Differentiability | 10 | 2 | 6 |
| Quadratic Equations & Theory of Equations | 10 | 4 | 7 |
| Sets, Relations & Functions | 10 | 3 | 8 |
| Binomial Theorem | 9 | 2 | 9 |
| Complex Numbers | 9 | 4 | 6 |
| Probability & Probability Distributions | 9 | 3 | 9 |
| Statistics (Mean, Variance, Dispersion) | 9 | 3 | 9 |
| Trigonometric Ratios, Identities & Equations | 9 | 3 | 9 |
| Vector Algebra | 9 | 3 | 9 |
| Straight Lines & Pair of Lines | 7 | 2 | 7 |
| Inverse Trigonometric Functions | 4 | 1 | 4 |
| Applications of Derivatives | 3 | 1 | 3 |
| Differentiation | 3 | 1 | 3 |
| Indefinite Integration | 1 | 1 | 1 |

---

### Batch 2 — chapters finished so far

| Subject | Chapter | Questions | Subtopics | Patterns |
| --- | --- | ---: | ---: | ---: |
| Physics | Laws of Motion & Friction | 8 | 6 | 8 |
| Physics | Mechanical Properties of Solids (Elasticity) | 6 | 3 | 5 |
| Physics | Electrostatics: Charges, Field, Gauss's Law, Potential | 6 | 2 | 6 |
| Physics | Semiconductor Electronics | 5 | 3 | 4 |
| Physics | Kinematics (1D, 2D, Projectile, Relative Motion) | 6 | 2 | 6 |
| Physics | Units, Dimensions & Errors | 5 | 2 | 3 |
| Physics | Rotational Motion | 5 | 3 | 5 |
| Physics | Oscillations (SHM) | 5 | 3 | 5 |
| Physics | Capacitance & Capacitors | 4 | 3 | 4 |
| Physics | Current Electricity | 5 | 3 | 5 |
| Physics | Ray Optics | 5 | 4 | 5 |
| Physics | Atoms & Nuclei | 5 | 4 | 4 |
| Chemistry | Purification, Estimation & Tests of Organic Compounds | 8 | 4 | 7 |
| Chemistry | General Organic Chemistry | 6 | 4 | 5 |
| Chemistry | p-Block Elements (Groups 13–18) | 6 | 4 | 6 |
| Chemistry | Coordination Compounds | 6 | 4 | 5 |
| Chemistry | d- and f-Block Elements | 6 | 4 | 5 |
| Chemistry | Alcohols, Phenols & Ethers | 6 | 2 | 5 |
| Chemistry | Atomic Structure | 5 | 3 | 5 |
| Chemistry | Aldehydes, Ketones & Carboxylic Acids | 4 | 3 | 4 |
| Chemistry | Solutions | 5 | 2 | 5 |
| Chemistry | Redox Reactions & Electrochemistry | 5 | 3 | 4 |
| Mathematics | Definite Integration & Area Under Curves | 13 | 4 | 8 |
| Mathematics | Binomial Theorem | 6 | 3 | 5 |
| Mathematics | Quadratic Equations & Theory of Equations | 6 | 3 | 6 |
| Mathematics | Conic Sections (Parabola, Ellipse, Hyperbola) | 6 | 4 | 6 |
| Mathematics | Three-Dimensional Geometry (Lines & Planes) | 9 | 5 | 9 |
| Mathematics | Differential Equations | 8 | 4 | 7 |
| Mathematics | Limits, Continuity & Differentiability | 7 | 2 | 6 |
| Mathematics | Matrices & Determinants | 7 | 4 | 6 |
| Mathematics | Sets, Relations & Functions | 7 | 4 | 6 |
| Mathematics | Vectors | 5 | 3 | 5 |
| Mathematics | Straight Lines | 5 | 2 | 5 |
| Mathematics | Applications of Derivatives | 5 | 4 | 5 |
| Mathematics | Probability | 5 | 3 | 5 |
| Mathematics | Sequences & Series | 5 | 3 | 5 |
| Mathematics | Complex Numbers | 5 | 3 | 5 |
| Physics | Gravitation | 4 | 2 | 4 |
| Physics | Mechanical Properties of Fluids | 4 | 4 | 4 |
| Physics | Wave Optics | 4 | 3 | 4 |
| Physics | Dual Nature of Matter & Radiation | 4 | 2 | 4 |
| Physics | Waves | 4 | 3 | 4 |
| Physics | Kinetic Theory of Gases | 4 | 2 | 4 |
| Chemistry | Chemical Bonding & Molecular Structure | 4 | 3 | 4 |
| Chemistry | Haloalkanes & Haloarenes | 4 | 2 | 3 |
| Chemistry | Biomolecules | 3 | 3 | 3 |
| Chemistry | Qualitative & Quantitative Analysis | 4 | 1 | 4 |
| Chemistry | Some Basic Concepts of Chemistry (Mole Concept) | 4 | 3 | 4 |
| Chemistry | Chemical Thermodynamics | 4 | 2 | 4 |
| Chemistry | Equilibrium | 4 | 2 | 3 |
| Chemistry | Chemical Kinetics | 4 | 4 | 4 |
| Mathematics | Permutations & Combinations | 4 | 2 | 4 |
| Mathematics | Inverse Trigonometric Functions | 4 | 2 | 4 |
| Physics | Electromagnetic Induction | 4 | 2 | 4 |
| Physics | Magnetic Effects of Current | 3 | 2 | 3 |
| Physics | Alternating Current | 3 | 2 | 3 |
| Physics | Electromagnetic Waves | 3 | 2 | 3 |
| Chemistry | Classification of Elements & Periodicity | 3 | 2 | 3 |
| Chemistry | Hydrocarbons | 3 | 2 | 3 |
| Mathematics | Circles | 3 | 2 | 3 |
| Mathematics | Trigonometry | 3 | 3 | 3 |
| Physics | Centre of Mass & Collisions | 2 | 1 | 2 |
| Physics | Thermal Properties of Matter | 2 | 2 | 2 |
| Physics | Communication Systems | 2 | 1 | 2 |
| Physics | Thermodynamics | 2 | 2 | 2 |
| Chemistry | General Principles of Metallurgy | 2 | 2 | 2 |
| Chemistry | Hydrogen | 2 | 2 | 2 |
| Chemistry | The s-Block Elements | 2 | 2 | 2 |
| Chemistry | Environmental Chemistry | 2 | 1 | 2 |
| Chemistry | Polymers | 2 | 2 | 2 |
| Chemistry | States of Matter | 2 | 2 | 2 |
| Chemistry | Surface Chemistry | 2 | 1 | 1 |
| Mathematics | Statistics | 1 | 1 | 1 |
| Mathematics | Mathematical Reasoning | 1 | 1 | 1 |
| Physics | Work, Energy & Power | 1 | 1 | 1 |
| Physics | Experimental Skills | 1 | 1 | 1 |
| Chemistry | Chemistry in Everyday Life | 1 | 1 | 1 |

---

## 3. Held questions and key mismatches

### Batch 1

Six questions are held. In every case the published answer would have had to be
one we do not believe, so under the batch rule ("on mismatch mark HELD and log,
do not publish") they stay out of `dist/`. All six are genuine disagreements
with the official key, not transcription gaps.

| Id | Subtopic | Our derivation | Official key | Why we held it |
| --- | --- | --- | --- | --- |
| `jee-main-2026-04-05-s1-q30` | `phy.laws-of-motion` | t = 1.89 s | 2 s | Block-on-wedge; solving the constraint equations exactly gives 1.89 s. The key's 2 s follows only from rounding g or dropping the wedge's recoil. |
| `jee-main-2026-04-05-s1-q72` | `che.practical-organic` | 41.56 % → 42 | 41 | Carius sulphur estimation. The stoichiometry gives 41.56 %, which rounds to 42, not 41. |
| `jee-main-2026-04-06-s1-q31` | `phy.rotation` | 100 revolutions | 50 | Torque and angular acceleration agree with the key; the revolution count does not. A factor of 2 is unexplained. |
| `jee-main-2026-04-06-s1-q67` | `che.alcohols-ethers` | tert-butyl benzoate | 3-tert-butylbenzoic acid | tert-Butyl alcohol / Cu, 573 K gives isobutylene; H⁺ + PhCOOH then adds the acid across it — the standard tert-butyl-ester route. The key's answer needs Friedel–Crafts alkylation of a ring deactivated by –COOH, which does not proceed. |
| `jee-main-2026-04-08-s2-q35` | `phy.thermodynamics` | Q = 25.9 J | 24.8 | Cyclic-process heat. No option matches our value, so there is nothing safe to publish. |
| `jee-main-2026-04-08-s2-q64` | `che.goc` | 4 aromatic species | 3 | Tropylium, phenanthrene and the cyclobutadiene dication are aromatic, and structure IV contains an intact benzene ring (verified by zooming the source at 8×: the right ring is a Kekulé benzene, the left has one C=C and two adjacent CH₂), making 4. |

`che.goc.aromaticity` therefore exists in `subtopics.json` with only a held
question in it; `build.mjs` emits no file and no page for it, which the audit
confirms.

### Batch 2

Nine are held. Eleven further questions whose source paper failed to print one
option are now published under the source-defect policy set out at the end of
this section; they were held in the earlier passes of this batch.

Of the nine, three are disagreements with the official key or questions whose
key we cannot reconstruct, and six are questions the source itself does not state
usably — the paper does not print something we would have to invent in order to
publish the question faithfully.

| Id | Subtopic | Why we held it |
| --- | --- | --- |
| `jee-main-2024-01-31-s1-q89` | `che.carbonyls.nucleophilic-addition-and-derivatives` | **Key mismatch.** 4-Hydroxybenzaldehyde with 1 equivalent of PhMgBr: the acidic phenolic O–H consumes the Grignard by proton transfer, so the aldehyde is never attacked, and aq. NH₄Cl returns the phenol. We derive 1 hydroxyl group in P; the key records 0. |
| `jee-main-2021-02-26-s1-q49` | `che.biomolecules.vitamins` | **Key mismatch.** The key records Vitamin K. Vitamin K is the cofactor for carboxylating prothrombin and factors VII, IX and X, so it is required *for* clotting and shortens clotting time; it is a vitamin K *deficiency* that delays clotting. The vitamin that actually delays clotting is Vitamin E, which antagonises that carboxylation and inhibits platelet aggregation. The key is defensible only if "helpful in delaying the blood clotting" is read as "helpful in correcting delayed clotting", which is not what the question says. |
| `jee-main-2021-02-26-s1-q13` | `phy.capacitance.networks-and-steady-state` | The printed condition has no real solution: parallel capacitance is always at least 4 times series capacitance (AM–GM), and the question asks for the case 15/4 = 3.75. The official key independently drops the question as a bonus. |
| `jee-main-2022-06-26-s1-q71` | `che.p-block.groups-15-and-16` | The key gives red P₄ for "A + alkali → an oxoacid with no P–H bond", and no option reproduces that chemistry: white P₄ gives H₃PO₂ (two P–H), P₂O₃/H₃PO₃ gives H₃PO₃ (one P–H), and red phosphorus is not attacked by alkali at all. |
| `jee-main-2022-06-26-s1-q77` | `che.goc.electronic-effects` | Four stereochemically drawn enamines that we could neither redraw faithfully nor derive with confidence. |
| `jee-main-2025-04-08-s2-q39` | `phy.magnetic-effects.field-produced-by-currents` | **The unreadable option is the answer.** Option (1) is a broken image in the source paper, and it is the one our derivation points to: the branches carry 2I/3 and I/3 in opposite senses about the centre, giving √2 μ₀I/(3πa), which none of the three legible options matches. Publishing it would ask the reader to pick an option whose text nobody can read. |
| `jee-main-2025-04-08-s2-q45` | `phy.semiconductors.diode-circuits` | **The unreadable option is the answer.** Option (2) prints only the unit "V", its numeral having dropped out, and that option is the one the key selects. Our derivation gives 0 V, which is almost certainly what it read, but "almost certainly" is not a transcription. |
| `jee-main-2025-04-08-s2-q55` | `che.coordination.bonding-theories-and-metal-carbonyls` | Option (3) is a broken image, and here the key itself records **two** accepted answers, 4 and 3, reflecting the real sp³d² / d²sp³ disagreement over [CrF₆]³⁻. With the key split between two mutually exclusive values there is no single derivation to match, so the source-defect policy does not apply. |
| `jee-main-2021-02-26-s1-q47` | `che.amines` | The two clues cannot both be met by any printed option. The Hinsberg result demands a secondary amine; ammonolysis of ethyl chloride demands diethylamine; diethylamine is not offered. The key's option (2) carries one CH₂ more than diethylamine, confirmed by enlarging the crop. |

### Batch 3

One question of the first Advanced chapter is held, and it is not a disagreement
with the official key.

| Id | Subtopic | Why we held it |
| --- | --- | --- |
| `jee-advanced-2022-p1-q44` | `che.carbonyls` | **No question text.** Only the reaction scheme survives in the source scan (acetylene over red-hot iron, Friedel-Crafts with 1-chloropropane, the cumene oxidation, acetyl chloride in pyridine, with step yields). What the question asks for cannot be read, so nothing is published; contrast-stretching the scan recovers no further glyphs. |

Three further questions of this chapter were held in the first pass because the
**official key itself accepts two different answers**. That is now supported
directly (section 9), and all three are published:

| Id | Our derivation | The key also accepts |
| --- | --- | --- |
| `jee-advanced-2022-p2-q49` | (1), (3) | (1), (2), (3) — whether α-tetralone counts as decolorizing bromine water |
| `jee-advanced-2024-p2-q47` | 12 | 6 — the count for R, if the hindered triketone is taken not to add the Grignard |
| `jee-advanced-2024-p2-q48` | 2 | 4 — a reading we have not been able to reconstruct from the paragraph |

Fourteen of the 510 staged Advanced questions carry such a key (2022 P1 1,
2022 P2 3, 2023 P1 1, 2024 P1 1, 2024 P2 4, 2025 P1 3, 2026 P2 1), and twelve
across the archive are keyed as bonus. Both are now published rather than held,
under the rules in section 9.

### Source defects: published with a declared placeholder

The open decision logged here in the previous pass has been settled. A question
whose source paper failed to print one option may now be published, but only
when **both** of these hold:

1. our own derivation, made before the key was consulted, agrees with the
   official key; and
2. the option that did not print is **not** the one the key selects.

The missing option is then shown in its own slot as the single fixed sentence
*"Option (n) is unreadable in the official question paper."* — never guessed at,
never filled in from what it probably said. The record carries a `source_defect`
field naming that option; the card shows a **Source defect** badge and a short
line explaining what is missing; and the placeholder stays a perfectly ordinary
selectable option, so the checker marks it wrong like any other wrong choice.

Two checks keep the rule honest, and both were negative-tested by forcing a key
onto a placeholder and watching them fire:

- `scripts/solved-pyq/build.mjs` refuses to build if a placeholder is the keyed
  answer, if a placeholder is undeclared, if `source_defect` names an option that
  carries no placeholder, if a question has more than one, or if an option claims
  a defect in any other wording.
- `scripts/audit.mjs` repeats the rule against the generated page data **and**
  against the served HTML, where it compares the rendered placeholder against the
  `data-correct` the checker actually uses.

Eleven questions are published this way. Nine of them come from the same paper,
`jee-main-2025-04-08-s2`, whose source crops carry a recurring rendering failure
in one option.

| Id | Subtopic | The option that did not print |
| --- | --- | --- |
| `jee-main-2024-01-31-s1-q07` | `mat.quadratic.roots-and-coefficients` | Option (1), printed as ": 1 : 4" with its first number dropped out. |
| `jee-main-2024-01-31-s1-q13` | `mat.circles.chords-and-points` | Option (3), a broken image. |
| `jee-main-2025-04-08-s2-q07` | `mat.pnc.selections` | Option (3), a broken image. |
| `jee-main-2025-04-08-s2-q10` | `mat.straight-lines.distances-angles-and-triangles` | Option (3), a broken image. |
| `jee-main-2025-04-08-s2-q28` | `phy.rotation.moment-of-inertia` | Option (1), a broken image. |
| `jee-main-2025-04-08-s2-q30` | `phy.kinematics.projectile-motion` | Option (4), a broken image. |
| `jee-main-2025-04-08-s2-q34` | `phy.waves.waves-on-a-string` | Option (3), a broken image. |
| `jee-main-2025-04-08-s2-q36` | `phy.electrostatics.gauss-law-and-conductors` | Option (3), a broken image. |
| `jee-main-2025-04-08-s2-q40` | `phy.waves.superposition-of-harmonic-waves` | Option (2), a broken image. |
| `jee-main-2025-04-08-s2-q58` | `che.d-f-block.colour-and-magnetic-behaviour` | Option (4), a broken image. |
| `jee-main-2025-04-08-s2-q60` | `che.coordination.magnetic-behaviour-of-complexes` | Option (3), a broken image. |

Two questions from the same paper stay held because the unreadable option is the
one the key selects (q39, q45), and a third because the key records two accepted
answers for it (q55). Those three are in the table above this one.

---

## 4. Figures

| | Count |
| --- | ---: |
| Original SVG figures drawn and published (batch 1) | 88 |
| Original SVG figures drawn and published (batch 2 so far) | 65 |
| Questions held because a figure could not be redrawn faithfully | **0** |

These counts are of individual drawings: a question offering four structures as
its options counts as four. (Earlier revisions of this report counted such a
question once, which understated both batches.)

Every figure is generated by `scripts/solved-pyq/circuit-svg.mjs` from a JSON
spec written by hand — wires, elements, paths, dots and labels. There is no
embedded `<image>` and no base64 raster anywhere in the tree; the audit checks
this.

Four questions carried structural drawings that were better served as text than
as a drawing, and were retyped rather than redrawn:

- `jee-main-2026-04-04-s1-q66` — nine compounds given as IUPAC names.
- `jee-main-2026-04-04-s2-q65` — a wedge-and-dash pair described bond by bond,
  preserving the printed CH₃-vs-Me labelling that the question turns on.
- `jee-main-2026-04-06-s2-q66` — reaction scheme written as text.
- `jee-main-2026-04-08-s2-q64` — held (see above).

---

## 5. Taxonomy

| | Count |
| --- | ---: |
| Subtopics in `subtopics.json` | 274 |
| Patterns in `patterns.json` | 830 |

The thirteen patterns added with the p-block chapter run from
`stoichiometry-through-a-named-reaction` and `structural-feature-hidden-in-the-formula`
(the one pattern of this batch that holds two questions on its own) to
`the-bartlett-experiment`. The seven added with the definite-integration chapter:
`limit-of-a-sum`, `existence-by-intermediate-value`, `piecewise-linear-area`,
`zeros-of-the-accumulated-area`, `sign-of-the-integrand`,
`recognise-a-semicircle` and `reciprocal-reflection`.

Two questions were retagged away from the chapter the private platform's
metadata gave them, because the chemistry in them belongs elsewhere:

- `jee-main-2026-04-05-s2-q59` — d-/f-block → p-block area.
- `jee-main-2026-04-05-s2-q60` — p-block → d-block / coordination.

### The "≥2 questions per pattern" rule — open decision

The spec says a pattern needs at least two questions and that singletons go to
a "Mixed / Other" bucket, with the taxonomy frozen after the JEE Main batch.
At batch-1 size the distribution is:

| Questions in a pattern | Patterns |
| ---: | ---: |
| 1 | 414 |
| 2 | 96 |
| 3 | 14 |
| 4 | 4 |
| 5 | 1 |

Applying the rule now would collapse 414 of 529 used patterns — 78 % — into
Mixed / Other on nearly every subtopic page, which would delete exactly the
recognition notes the module exists to provide. The patterns themselves are
sound; there is simply only one year of questions behind most of them.

**Recommendation: do not freeze yet.** Keep the named patterns, add the rest of
JEE Main and the Advanced batches on top of them, and apply the ≥2 rule (and
the freeze) once the counts can support it. This is flagged for a decision
rather than applied silently.

Subtopic sizes, for reference: 16 subtopics with 1 question, 69 with 2, 54 with
3, 49 with 4, 21 with 5, 6 with 6, 1 with 7, 1 with 9.

---

## 6. Source-quality notes on published questions

### Batch 1

Eleven published questions carry a `notes` line recording a defect or oddity in
the source paper. The answer is unaffected in every case; the note is shown on
the card so a student is not left wondering.

| Id | Note |
| --- | --- |
| `jee-main-2026-04-04-s1-q31` | Option 3 is blank in the source; the answer is unaffected. |
| `jee-main-2026-04-04-s1-q36` | Awarded as a bonus in the official key. |
| `jee-main-2026-04-04-s1-q66` | Structures retyped as IUPAC names. |
| `jee-main-2026-04-04-s2-q12` | Option 3 is blank in the source; the answer is option 2. |
| `jee-main-2026-04-04-s2-q65` | Wedge-and-dash structures retyped as bond-by-bond descriptions. |
| `jee-main-2026-04-05-s1-q06` | Option 1 is blank in the source. |
| `jee-main-2026-04-05-s1-q25` | Awarded as a bonus in the official key. |
| `jee-main-2026-04-05-s2-q59` | Retagged to the p-block area. |
| `jee-main-2026-04-05-s2-q60` | Retagged to d-block / coordination. |
| `jee-main-2026-04-06-s1-q71` | Unit slip in the printed question; solved in the intended units. |
| `jee-main-2026-04-06-s2-q45` | Two options are defensible; the key's choice is marked and the other is explained. |

### Batch 2

| Id | Note |
| --- | --- |
| `jee-main-2021-02-26-s1-q21` | The key records 3; the exact critical force is 10 N, so x = 3.33 and 3 is its nearest integer. |
| `jee-main-2021-02-26-s1-q41` | Option 4 is loosely worded: the magnesia mixture precipitates MgNH₄PO₄, ignited and weighed as Mg₂P₂O₇. |
| `jee-main-2021-02-26-s1-q64` | Stray OCR list numbering printed before options (1)–(3). |
| `jee-main-2021-02-26-s1-q65` | Stray OCR list numbering printed before options (2) and (3). |
| `jee-main-2021-02-26-s1-q83` | Dropped by NTA; the second boundary of the region is never stated. |
| `jee-main-2022-06-26-s1-q10` | Dropped by NTA; the line cuts the graph four times and the question does not say which region it means. |
| `jee-main-2022-06-26-s1-q74` | Options drawn as structures in the source; transcribed here in condensed form. |
| `jee-main-2022-06-26-s1-q76` | Options given only as skeletal structures with no names; redrawn here and named. |
| `jee-main-2024-01-31-s1-q01` | A stray number is printed in front of the text of option (4). |
| `jee-main-2024-01-31-s1-q09`, `-q12`, `-q16`, `-q40` | One option is printed flush with the left margin instead of beside its label. |
| `jee-main-2021-02-26-s1-q45` | Options given only as structures; redrawn here as original SVG and named. |
| `jee-main-2025-04-08-s2-q67` | Two options draw cyclohexyl and phenyl as rings; written out in condensed form. |
| `jee-main-2021-02-26-s1-q28`, `jee-main-2022-06-26-s1-q49`, `-q58`, `jee-main-2024-01-31-s1-q48` | Figure redrawn here as original SVG; the private source image is not reproduced. |

---

## 7. Verification run after every chapter

1. Derive every answer independently from the typed question alone.
2. `node scripts/solved-pyq/patch.mjs <patch>` — read the printed official-key
   echo back against each solution; disagreement means HELD, not a rewrite.
3. `node scripts/solved-pyq/build.mjs` — held questions are dropped here.
4. `npx astro build`.
5. `node scripts/audit.mjs` — the **full** audit, repo checks included, must
   pass. (`--dist` alone skips the repo checks and has let a private field name
   reach a commit before now.)
6. `grep -ro 'katex-error' dist/ | wc -l` — must be 0.
7. Browser-verify any new figure at 375 px and at full width.
8. For an Advanced chapter, answer one multi-correct card fully and one
   partially in the browser, and check the marks shown against that paper's own
   scheme.
9. Confirm every held id is absent from `dist/`.

---

## 8. JEE Advanced marking schemes

An Advanced paper marks its own sections, and the schemes really do move from
year to year. A checker with one scheme built into it would mis-score most of
the archive, so each section's scheme is read from that paper's own printed
instructions and stored with every question in it.

What differs across 2022–2026:

| | 2022 | 2023 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- |
| Multi-correct, full marks | +4 | +4 | +4 | +4 | +4 |
| Multi-correct, negative | −2 | −2 | −2 | −2 | **−1** |
| Partial credit tiers | +3 / +2 / +1 | +3 / +2 / +1 | +3 / +2 / +1 | +3 / +2 / +1 | +3 / +2 / +1 |
| Single-correct | +3 / −1 | +3 / −1 | +3 / −1 | +3 / −1, and +4 / −1 in section 4 | +3 / −1, and +4 / −1 in section 4 |
| Numerical | +3, no negative (but −1 in P2 Physics) | +4, and +3 in P2 section 4; no negative | +4, and +3 in P2 section 4; no negative | +4, no negative | +4, no negative, and +2 in P2 section 4 |

The per-section differences inside one paper matter as much as the per-year
ones. In 2022 Paper 2 the integer sections are marked +3/−1 in Physics but
+3/0 in Mathematics and Chemistry, and the Chemistry matching-list section
carries no negative while the Physics and Mathematics ones carry −1. Those are
not transcription slips; they are what the paper prints.

**How it is stored.** `scripts/solved-pyq/stub-adv.mjs` writes, per section:
full marks, negative marks, what an unanswered question scores, and the
partial-credit tiers in our own wording. The instruction prose itself is never
copied out of the private platform. The scheme is attached to each question as
`marking_scheme` and repeated once on the paper.

**How it is checked.** Every figure read out of the instructions is compared
against the per-question marks the key file carries; a disagreement is reported,
not reconciled silently. `build.mjs` and `audit.mjs` both refuse a published
Advanced multi-correct or numerical question that has no scheme, or whose scheme
is missing its full marks, its negative, or any of its three partial-credit
tiers. `src/scripts/quiz.js` scores from the scheme on the card, and falls back
to +4/+3/+2/+1/−2 only for a card that carries none.

**Figures recovered from a sibling section (4).** All four are in 2022 Paper 2,
where one partial-credit figure did not survive the scan in a section. Each was
recovered from another multi-correct section of the same paper, which prints the
same scheme, and each is recorded as such in the data. All four are consistent
with the standard 2022 multi-correct scheme (+4 / +3 / +2 / +1 / −2), which is
how they were cleared:

| Paper | Section | Note |
| --- | --- | --- |
| 2022 Paper 2 | `mat-s2` | The +3 tier did not print legibly; recovered from sibling section `phy-s2`; consistent with the standard 2022 scheme. |
| 2022 Paper 2 | `phy-s2` | The +2 tier did not print legibly; recovered from sibling section `mat-s2`; consistent with the standard 2022 scheme. |
| 2022 Paper 2 | `phy-s2` | The +1 tier did not print legibly; recovered from sibling section `mat-s2`; consistent with the standard 2022 scheme. |
| 2022 Paper 2 | `che-s2` | The +3 tier did not print legibly; recovered from sibling section `mat-s2`; consistent with the standard 2022 scheme. |

Nothing was filled in from another year or from general knowledge of the exam:
where a figure is missing and no other section of the same paper states it, the
scheme is left incomplete and the build refuses to publish the question.

---

## 9. Keys that accept more than one answer, and bonus questions

Two kinds of question used to be held for a reason that had nothing to do with
our own work: the board's key allows more than one answer, or the board dropped
the question and gave the marks to everyone. Both are now published.

**More than one accepted answer.** The stub generator carries every answer the
key accepts into `accepted_answers` on the question, next to the single answer we
derive ourselves. Publication still turns on our own derivation: `patch.mjs`
checks that what we derived is one of the accepted answers, and holds the
question if it is not — our answer and the key parting company is still a hold,
exactly as before. On the page:

- the checker counts **any** accepted answer as right, and for a multi-correct
  question scores the attempt against whichever accepted set treats it best, so
  no reader loses marks for having followed a reading the board itself allowed;
- where two accepted answers would score the same, the options are marked
  against our own derivation, which is the one the solution explains;
- the card carries a chip saying how many answers the key accepts, and the
  reveal names them: *Official key accepts: (1), (2), (3) or (1), (3)*;
- `accepted_note` adds one line on what the readings differ over, and the
  solution ends with a short paragraph on the alternative. Where we cannot
  reconstruct the other reading we say so rather than invent one.

**Bonus questions.** A question the board dropped is published when its text is
fully readable and not self-contradictory; an unreadable or contradictory one
stays held, as any other unusable question would. The card says *Bonus — marks
awarded to all candidates*, there is no Check button and no verdict, and the
only control reveals the solution. The chemistry or physics is still worth
reading, which is why these are published at all.

**What the audit enforces.** Every accepted answer must be a real option of that
question or a real number; the answer we publish must be one of the accepted
ones; an option the source paper failed to print can no more be an accepted
answer than it can be the keyed one; a bonus question carries no accepted
answers and must use the fixed bonus wording. The same checks run against the
built HTML, so a card cannot ship accepting something the data does not.

