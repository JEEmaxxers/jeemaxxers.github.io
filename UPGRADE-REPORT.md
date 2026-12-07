# Site upgrade — phase report

One section per phase. Each is written after the phase has been built, audited, committed, pushed
and checked live.

---

## Phase 1 — Interactive questions

**Status:** done. Phases 2–4 not started.

### The problem

Every Solved PYQ card marked the correct option green at render time, and printed the answer and the
answer-source badge above the solution. A reader could not attempt a question without the answer
already being on screen. 669 published cards were affected — all of them.

### What the cards do now

| Format | Flow |
| --- | --- |
| Single-correct MCQ | Click an option. It locks at once. Right → green with a check. Wrong → red with a cross, and the correct option is marked green and dashed. |
| Multi-correct | Tick one or more, press **Check**. Each option is marked chosen-right, chosen-wrong or missed, and the card prints the JEE Advanced partial-marking result for that exact selection. |
| Numerical / Integer | Type into a box, press **Check** or Enter. The key's tolerance is honoured where the key gives one; an integer key still accepts `3`, `3.0` and `3.00`. |
| Matrix-match, Paragraph | Routed by the shape of the key, not by the format label: a key with several indices gets the select-then-check flow, a single index gets click-to-lock, a value gets the input. |
| Bonus / unkeyed | Nothing to check, so the card offers only **Show answer and solution**. |

Every card also has **Show answer** (give up without guessing) and, once attempted, **Reset**.

The answer line and its source badge are revealed only after an attempt. The solution stays one more
click away, behind its own **Show solution**.

### Partial marking

Implemented as the current JEE Advanced scheme, and verified case by case against a test page:

| Selection | Marks |
| --- | ---: |
| All correct options, nothing wrong | +4 |
| 3 of 4 correct, nothing wrong | +3 |
| 2 of 3 or more correct, nothing wrong | +2 |
| 1 of 2 or more correct, nothing wrong | +1 |
| Any wrong option ticked | −2 |

Pressing Check with nothing ticked is treated as a slip, not as an attempt worth zero: the card says
"Pick at least one option first" and stays open.

### No-JavaScript fallback

The server sends the answer and the solution inside one **collapsed** `<details>`. With no script it
is the whole feature: nothing is on screen until the reader opens it, and the text is still in the
HTML, so it is still indexable. When the script does run it takes that block apart — the answer and
the solution are *moved* into a hidden reveal block, not copied, so the page never carries either
twice — and the interactive controls appear.

### Accessibility

- Options are real `<button>` and `<input type="checkbox">` elements, so Tab and Enter work with no
  extra code, and focus rings are explicit.
- Keys **1–9** pick the matching option while the card has focus, and are ignored while the reader is
  typing in the numerical box.
- Each card carries its own `aria-live="polite"` status line. It announces the verdict in words,
  including which option was correct and, for multi-correct, the marks scored.
- Verdicts never rest on colour alone: ✓ and ✗ marks, a worded "Correct / Partly correct /
  Incorrect" label, and a dashed border for a missed option.
- `prefers-reduced-motion` disables the option transition.

### Attempt memory

Attempts are kept in `localStorage` under `jeemaxxers.attempts.v1` and nowhere else — no network
call, no account, nothing leaves the device. Every read and write is wrapped, because a browser in
private mode throws on the first access. A subtopic page shows **"Attempted x / y"** once something
has been tried, with a **Clear my attempts on this page** control beside it.

### Audit — new section

`scripts/audit.mjs` gained a sixth section that reads the **built HTML**, not the source, and fails
the build if any of these is true for any of the 669 cards:

- the answer is not behind a collapsed `<details class="q-disclose">`, or that `<details>` is `open`;
- the reveal block ships without `hidden`;
- any option carries `data-mark` (the attribute the script writes after a check);
- one option is styled differently from its siblings, or carries a verdict colour;
- an option carries a `title` tooltip;
- a card has no mode, or a mode with no usable `data-correct`;
- options are missing their indices or repeat one.

That last check is there because of a real bug this phase: the `data-i` index sat on the checkbox
but not on its `.opt` wrapper, so every index read as `NaN` — and because `[NaN].includes(NaN)` is
true, *every* option in a multi-correct question came back "wrong" and every attempt scored −2. It
was caught by the test page, not by the live data, since JEE Main 2026 has no multi-correct
questions. The audit now fails on the shape that caused it.

The leak checks were themselves negative-tested: injecting `data-mark` and an `open` disclosure into
a built page makes the audit fail, and removing them makes it pass.

### Pipeline changes

- `stub.mjs` now emits `{kind: "options", indices: [...]}` when the official key gives more than one
  index, instead of silently keeping only the first. Nothing in the current data hits this; JEE
  Advanced will.
- `patch.mjs` accepts `answer_indices` and `answer_tolerance`, and derives the answer text for a
  multi-correct key from the option labels.

### Verification

- `node scripts/solved-pyq/build.mjs` → 669 published, 6 held, unchanged.
- `npx astro build` → 618 pages.
- `node scripts/audit.mjs --dist` → passes, including the new section: *669 question card(s) checked
  for answer leakage*.
- 0 KaTeX errors.
- Driven in a real browser: single-correct right and wrong, numerical inside and outside tolerance,
  non-numeric and empty input, bonus, reset, clear-all, reload-and-restore, and keyboard selection.
- Multi-correct and tolerance were driven on a scratch test page, since no published question uses
  them yet; all seven partial-marking cases produce the table above.
- Checked at 375 px in both light and dark; option rows, marks and the revealed solution all hold,
  and long display equations still scroll inside their own box.

### Not done in this phase

Phases 2, 3 and 4 are untouched, as instructed. The look of the cards is the existing style with the
new states added; the visual identity work is Phase 2.
