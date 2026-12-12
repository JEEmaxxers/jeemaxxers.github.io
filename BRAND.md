# JEE MAXXERS — brand and design system

The written specification. The implementation is `src/styles/global.css` (tokens and components),
`src/components/Logo.astro` (the mark) and `scripts/brand/make-assets.mjs` (icons, manifest, social
card). If the two ever disagree, this file is the intent and the CSS is the bug.

Everything here is drawn or written for this site. No stock art, no template, no third-party asset.

---

## 1. The idea

The site exists because the papers are countable. Every page is, underneath, a count: how often a
chapter is asked, what a year's share was, how many questions are solved. So the identity is a
**bar chart that rises**, and the tone is a **quiet instrument panel** — dense, legible, unexcited.
Nothing on the site should look like it is selling a course.

**Tagline:** *Data-driven JEE prep.*

---

## 2. Logo

**Mark.** Three rising rounded bars. The two shorter bars are sky (the second at full strength, the
first at 72% so the rise reads as depth), the tallest is amber. Bars are bottom-aligned, with a
corner radius of 2.4 on a 32-unit grid — soft, not pill-shaped.

**Wordmark.** `JEE` in the text colour, `MAXXERS` in sky, set in the heaviest geometric sans
available (Inter Black or ExtraBold, falling back to the system UI sans), letter-spaced +0.06em.
One word, no space, so it reads as a single mark.

**Short form.** The mark alone on a rounded ink tile, which is what the favicon, the app icons and
the apple-touch icon use. Never crop the bars; never set the wordmark without the mark on a dark
background smaller than 180 px wide.

**Clear space.** At least the width of the shortest bar on every side.

**Don'ts.** No gradients inside the bars, no shadow under the mark, no outline version, no rotation,
no rearranging the bar heights, no recolouring the amber bar to sky (the rise is the point).

---

## 3. Colour

The palette replaces Tailwind's slate, sky and amber scales outright, so a stray utility class
cannot reach a non-brand colour.

| Role | Dark | Light |
| --- | --- | --- |
| Page background | `#020618` | `#FFFFFF` |
| Sunken / section band | `#020618` | `#F6F8FB` |
| Card surface | `#0B1426` | `#FFFFFF` |
| Raised surface | `#1D293D` | `#F6F8FB` |
| Border | `#22304A` | `#DCE3EC` |
| Text | `#E2E8F0` | `#0B1426` |
| Muted text | `#90A1B9` | `#4A5A70` |
| Primary (links, actions) | `#38BDF8` | `#0369A1` |
| Highlight ("top", amber) | `#FBBF24` | `#B45309` |
| Focus ring | `#38BDF8` | `#0EA5E9` |

**Contrast.** Every pairing above meets WCAG AA for its size: muted text on the page background is
7.4:1 in dark and 7.9:1 in light; the light-mode primary is 6.4:1 on white, which is why links are
sky-700 in light and sky-400 in dark rather than one colour in both.

**Amber is rationed.** It marks the single most important thing on a screen — the tallest bar, the
top chapter, the "100% free" badge — and nothing else. A screen with amber in three places has a
bug.

**Verdict colours** (used only after a reader has answered): emerald for correct, rose for
incorrect, amber for partly correct. They are never the only signal: every verdict also carries a
word and a glyph.

---

## 4. Type

One family: Inter where the reader has it, otherwise the system UI sans. No web font is downloaded —
the first paint should not wait on a network round trip.

| Step | Size | Weight | Used for |
| --- | --- | --- | --- |
| Display | 2.25–3rem | 800 | Home headline only |
| H1 | 1.875rem | 800 | Page title |
| H2 | 1.25rem | 600 | Section |
| H3 | 1rem | 600 | Sub-section |
| Body | 1rem / 1.75 | 400 | Prose |
| Small | 0.875rem | 400 | Tables, cards |
| Micro | 0.75rem | 500–600 | Eyebrows, labels, chips |

Headings are tracked tight (−0.02em); eyebrows and chips are tracked loose (+0.06–0.08em) and set in
caps. Measure for prose is capped around 70 characters.

---

## 5. Space, radius, elevation, motion

- **Space** is a 4 px scale. Card padding 16 px on phones, 20–24 px from `sm` up. Section rhythm is
  32 px between blocks, 48–64 px between major bands.
- **Radius**: 6 px on controls and chips, 10 px on inputs and buttons, 14 px on cards, 20 px on
  large panels, full on pills.
- **Elevation** is a border first. In dark mode there is no drop shadow at all — depth comes from
  the surface step (`#020618` → `#0B1426` → `#1D293D`). In light mode a card gets a 1 px border and
  a shadow barely strong enough to lift it.
- **Motion** is 140 ms for a hover or a colour change, 220 ms for anything that moves or resizes,
  on `cubic-bezier(0.2, 0, 0, 1)`. Only purposeful motion: a tile lifts 1 px on hover, a verdict
  fades in. No parallax, no entrance animation, no carousel. `prefers-reduced-motion: reduce` cuts
  every transition and animation to zero.

---

## 6. Components

Named in `global.css`, used everywhere, never re-invented inline:

`.surface` · `.surface-sunken` · `.tile` (a card that is a link) · `.btn` with `.btn-primary` /
`.btn-ghost` · `.stat-value` + `.stat-label` · `.eyebrow` · `.badge-top` (the amber pill) ·
`.chip` / `.chip-on` (filters) · `.soon` (a dashed "coming soon" panel) · the question card and its
answer states (`.opt`, `.opt-key`, `data-mark`) · `.prose-page` and `.qbody` for generated prose.

Rules that hold across all of them:

- Focus is always visible: a 2 px sky ring, offset 2 px. Never `outline: none` without a replacement.
- Any control that is a link is an `<a>`; anything that acts on the page is a `<button>`. Tiles are
  single links, not click-handlers on a div.
- Tables scroll inside their own box on a phone rather than widening the page. So does a long
  formula.
- A number on a card is a `.stat-value` with a `.stat-label` under it, in that order, so the eye
  lands on the figure.

---

## 7. Empty and "coming soon" states

Nothing on this site is allowed to be a blank page. A zone that is not finished shows a `.soon`
panel that says, in order: what is not there yet, **what is there instead**, and a link to it. A
"coming soon" state with no onward link is a bug.

---

## 8. Voice

Plain, specific, and never breathless. The site says what it has and what it does not.

- Write "1,024 questions solved so far", not "thousands of questions!".
- Say "approximate, based on topic tagging" on anything approximate, every time.
- No exclamation marks, no "crack the exam", no countdowns, no scarcity, no comparison to other
  sites, no emoji in product copy.
- Admit limits in the same sentence as the claim: "every answer is checked against the official key;
  where our own working disagrees with the key, the question is held back rather than published."
- Second person for instructions ("pick a chapter"), first person plural only where a human judgement
  was made ("we hold this question because …").
