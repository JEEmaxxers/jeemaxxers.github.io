/**
 * Solved PYQs — attempt-before-answer.
 *
 * The server sends every card with its answer and solution inside a collapsed <details>, so the page
 * works, and indexes, with no JavaScript at all. This script takes that apart and rebuilds it as an
 * attempt: the answer moves into a hidden block that only opens once the reader has committed.
 *
 * Nothing here talks to the network. Attempts are kept in localStorage and nowhere else, and every
 * access to it is wrapped, because a browser in private mode throws on the first read.
 */

const STORE = "jeemaxxers.attempts.v1";

function load() {
  try {
    const raw = localStorage.getItem(STORE);
    const v = raw ? JSON.parse(raw) : null;
    return v && typeof v === "object" ? v : {};
  } catch { return {}; }
}
function save(all) {
  try { localStorage.setItem(STORE, JSON.stringify(all)); } catch { /* private mode, quota: ignore */ }
}

let attempts = load();

/* ---------- marking ---------------------------------------------------------------------------- */

/* Each JEE Advanced paper marks its own sections, so the scheme travels with the card in
 * data-marking: { f: full, w: negative, p: [[tier, marks], ...] }. Where a card carries none — an
 * older record, or a Main question — these are the values the cards assumed before. */
const DEFAULT_MARKING = { f: 4, w: -2, p: [[3, 3], [2, 2], [1, 1]] };

function readMarking(card) {
  const raw = card.dataset.marking;
  if (!raw) return DEFAULT_MARKING;
  try {
    const m = JSON.parse(raw);
    if (typeof m.f !== "number" || typeof m.w !== "number") return DEFAULT_MARKING;
    return { f: m.f, w: m.w, p: Array.isArray(m.p) ? m.p : [] };
  } catch { return DEFAULT_MARKING; }
}

const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

/** Partial marking for a multiple-correct question, under its own paper's scheme. */
function partialMarks(chosen, correct, scheme) {
  const s = scheme || DEFAULT_MARKING;
  const tier = (t) => (s.p.find((x) => x[0] === t) || [])[1];
  const wrong = chosen.filter((i) => !correct.includes(i)).length;
  const hit = chosen.filter((i) => correct.includes(i)).length;
  if (wrong > 0) return { marks: s.w, label: signed(s.w) };
  if (chosen.length === 0) return { marks: 0, label: "0" };
  if (hit === correct.length) return { marks: s.f, label: signed(s.f) };
  // The tiers are the paper's own; one it does not offer simply scores nothing.
  if (correct.length === 4 && hit === 3 && tier(3) !== undefined) return { marks: tier(3), label: signed(tier(3)) };
  if (correct.length >= 3 && hit === 2 && tier(2) !== undefined) return { marks: tier(2), label: signed(tier(2)) };
  if (correct.length >= 2 && hit === 1 && tier(1) !== undefined) return { marks: tier(1), label: signed(tier(1)) };
  return { marks: 0, label: "0" };
}

/** A typed numerical answer, compared against the key within whatever tolerance the key allows. */
function valueMatches(typed, target, tol) {
  const x = Number(String(typed).trim().replace(/,/g, ""));
  if (!Number.isFinite(x)) return null;             // not a number at all
  const t = Number.isFinite(tol) ? tol : 0;
  // An integer key with no stated tolerance still accepts 3, 3.0 and 3.00.
  return Math.abs(x - target) <= t + 1e-9;
}

/* ---------- one card --------------------------------------------------------------------------- */

function setUpCard(card, page) {
  const id = card.dataset.q;
  const mode = card.dataset.mode;
  const live = card.querySelector(".q-live");
  const state = card.querySelector(".q-state");
  const actions = card.querySelector(".q-actions");
  const reveal = card.querySelector(".q-reveal");
  const disclose = card.querySelector(".q-disclose");
  const checkBtn = card.querySelector(".q-check");
  const giveBtn = card.querySelector(".q-give");
  const resetBtn = card.querySelector(".q-reset");
  const scoreOut = card.querySelector(".q-score");
  const numbox = card.querySelector(".q-numbox");
  const input = card.querySelector(".q-input");
  // Every option must carry its own index; one that does not would read as NaN and poison the
  // comparison for the whole card, so it is dropped rather than silently mismarked.
  const opts = [...card.querySelectorAll(".opt")].filter((o) => Number.isInteger(Number(o.dataset.i)));
  const marking = readMarking(card);
  // A card that brought its own scheme is scored by that paper; one that did not falls back.
  const schemeLabel = card.dataset.marking ? "This paper's marking" : "JEE Advanced marking";

  if (!reveal || !disclose) return null;

  /* Take the static disclosure apart: the answer becomes a block we unhide, the solution keeps its
     own "Show solution" control. Moved, not copied, so the page does not carry it twice. */
  const answerEl = disclose.querySelector(".q-answer");
  const solutionEl = disclose.querySelector(".q-solution");
  if (answerEl) reveal.appendChild(answerEl);
  if (solutionEl) {
    const d = document.createElement("details");
    d.className = "mt-3";
    const s = document.createElement("summary");
    s.className = "cursor-pointer select-none text-sm font-medium text-sky-700 hover:underline dark:text-sky-400";
    s.textContent = "Show solution";
    d.appendChild(s);
    d.appendChild(solutionEl);
    reveal.appendChild(d);
  }
  disclose.remove();

  actions.classList.remove("hidden");
  actions.classList.add("flex");
  if (numbox) numbox.classList.remove("hidden");
  // Single-correct locks on the click itself, so it has no Check button.
  if (mode === "single" || mode === "none") checkBtn.hidden = true;
  if (mode === "none") giveBtn.textContent = "Show answer and solution";

  const correctSet = mode === "multi"
    ? card.dataset.correct.split(",").filter(Boolean).map(Number)
    : [];
  const correctOne = mode === "single" ? Number(card.dataset.correct) : -1;
  const target = mode === "value" ? Number(card.dataset.correct) : NaN;
  const tol = card.dataset.tolerance ? Number(card.dataset.tolerance) : NaN;

  /* A few official keys accept more than one answer. data-accepted carries the whole accepted set,
   * and every one of them counts as right; data-correct is still our own derivation, which is what
   * the reveal marks on the options. */
  let accepted = [];
  try { accepted = card.dataset.accepted ? JSON.parse(card.dataset.accepted) : []; } catch { accepted = []; }
  /* Our own derivation goes first, so that when two accepted answers would score the same the
   * options are marked against the one the solution below actually explains. */
  const acceptedSets = mode === "multi" && accepted.length
    ? accepted.map((a) => [...a].sort((x, y) => x - y))
        .sort((a, b) => (String(a) === String(correctSet) ? -1 : String(b) === String(correctSet) ? 1 : 0))
    : mode === "multi" ? [correctSet] : [];
  const acceptedOnes = mode === "single" && accepted.length ? accepted : [correctOne];
  const acceptedValues = mode === "value" && accepted.length ? accepted : [target];
  const acceptedPhrase = () =>
    mode === "multi" ? acceptedSets.map((set) => `options ${set.map((i) => i + 1).join(", ")}`).join(" or ")
    : mode === "single" ? acceptedOnes.map((i) => `option ${i + 1}`).join(" or ")
    : acceptedValues.join(" or ");

  let done = false;

  function say(msg) { if (live) live.textContent = msg; }

  function setState(text, cls) {
    state.textContent = text;
    state.className = "q-state ml-auto text-xs font-medium " + cls;
  }

  function lock() {
    done = true;
    for (const o of opts) {
      if (o.tagName === "BUTTON") o.disabled = true;
      const box = o.querySelector(".opt-box");
      if (box) box.disabled = true;
    }
    if (input) input.readOnly = true;
    checkBtn.hidden = true;
    giveBtn.hidden = true;
    resetBtn.classList.remove("hidden");
    reveal.hidden = false;
    page.refresh();
  }

  function markOption(el, kindName) {
    el.dataset.mark = kindName;                       // chosen-right | chosen-wrong | missed
    const mark = el.querySelector(".opt-mark");
    if (mark) mark.textContent = kindName === "chosen-wrong" ? "✗" : "✓";
  }

  function optionAt(i) { return opts.find((o) => Number(o.dataset.i) === i); }

  /* ---- the three flows ---- */

  function finishSingle(chosen) {
    if (done) return;
    const right = acceptedOnes.includes(chosen);
    markOption(optionAt(chosen), right ? "chosen-right" : "chosen-wrong");
    if (!right) for (const i of acceptedOnes) markOption(optionAt(i), "missed");
    setState(right ? "Correct" : "Incorrect", right ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400");
    if (card.dataset.marking) scoreOut.textContent = `${schemeLabel}: ${signed(right ? marking.f : marking.w)}`;
    say(right ? "Correct." : `Incorrect. The official key accepts ${acceptedPhrase()}.`);
    record(right ? "correct" : "wrong", [chosen]);
    lock();
  }

  function finishMulti() {
    if (done) return;
    const chosen = opts.filter((o) => o.querySelector(".opt-box").checked).map((o) => Number(o.dataset.i));
    // Checking with nothing ticked is a slip, not an attempt worth zero: nudge instead of locking.
    if (chosen.length === 0) {
      say("Pick at least one option first.");
      (opts[0]?.querySelector(".opt-box"))?.focus();
      return;
    }
    /* Scored against whichever accepted answer treats the attempt best, so a candidate is never
     * punished for having followed one of the readings the board itself allowed. */
    let best = { marks: -Infinity, label: "", set: correctSet };
    for (const set of acceptedSets) {
      const got = partialMarks(chosen, set, marking);
      if (got.marks > best.marks) best = { ...got, set };
    }
    const { marks, label, set: scoredAgainst } = best;
    for (const o of opts) {
      const i = Number(o.dataset.i);
      const picked = chosen.includes(i);
      const isRight = scoredAgainst.includes(i);
      if (picked && isRight) markOption(o, "chosen-right");
      else if (picked && !isRight) markOption(o, "chosen-wrong");
      else if (!picked && isRight) markOption(o, "missed");
    }
    const all = marks === marking.f;
    const verdict = all ? "correct" : marks > 0 ? "partial" : "wrong";
    setState(all ? "Correct" : marks > 0 ? "Partly correct" : "Incorrect",
             all ? "text-emerald-700 dark:text-emerald-400"
                 : marks > 0 ? "text-amber-700 dark:text-amber-400"
                 : "text-rose-700 dark:text-rose-400");
    scoreOut.textContent = `${schemeLabel}: ${label}`;
    say(`${all ? "All correct" : marks > 0 ? "Partly correct" : "Incorrect"}. ` +
        `${accepted.length ? "The official key accepts" : "Correct:"} ${acceptedPhrase()}. ` +
        `Marks under ${schemeLabel.toLowerCase()}: ${label}.`);
    record(verdict, chosen);
    lock();
  }

  function finishValue() {
    if (done) return;
    const typed = input.value;
    if (!typed.trim()) { input.focus(); say("Type a number first."); return; }
    let ok = false;
    for (const t of acceptedValues) {
      const got = valueMatches(typed, t, tol);
      if (got === null) { input.focus(); say("That is not a number."); return; }
      if (got) ok = true;
    }
    input.dataset.mark = ok ? "chosen-right" : "chosen-wrong";
    setState(ok ? "Correct" : "Incorrect", ok ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400");
    if (card.dataset.marking) scoreOut.textContent = `${schemeLabel}: ${signed(ok ? marking.f : marking.w)}`;
    const list = acceptedPhrase();
    const shown = Number.isFinite(tol) && tol > 0 ? `${list} (± ${tol})` : list;
    say(ok ? "Correct." : `Incorrect. The ${accepted.length ? "official key accepts" : "correct answer is"} ${shown}.`);
    record(ok ? "correct" : "wrong", typed.trim());
    lock();
  }

  function giveUp() {
    if (done) return;
    if (mode === "single") for (const i of acceptedOnes) markOption(optionAt(i), "missed");
    if (mode === "multi") for (const set of acceptedSets) for (const i of set) markOption(optionAt(i), "missed");
    setState("Answer shown", "text-slate-600 dark:text-slate-400");
    say("Answer shown.");
    record("shown", null);
    lock();
  }

  function reset() {
    done = false;
    for (const o of opts) {
      delete o.dataset.mark;
      const mark = o.querySelector(".opt-mark");
      if (mark) mark.textContent = "";
      if (o.tagName === "BUTTON") { o.disabled = false; o.setAttribute("aria-pressed", "false"); }
      const box = o.querySelector(".opt-box");
      if (box) { box.disabled = false; box.checked = false; }
    }
    if (input) { input.readOnly = false; input.value = ""; delete input.dataset.mark; }
    state.textContent = "";
    state.className = "q-state ml-auto hidden text-xs font-medium";
    scoreOut.textContent = "";
    reveal.hidden = true;
    resetBtn.classList.add("hidden");
    giveBtn.hidden = false;
    if (mode !== "single" && mode !== "none") checkBtn.hidden = false;
    say("Reset. Try again.");
    forget();
    page.refresh();
  }

  function record(verdict, selection) {
    attempts[id] = { v: verdict, s: selection, t: Date.now() };
    save(attempts);
  }
  function forget() { delete attempts[id]; save(attempts); }

  /* ---- restore a previous attempt ---- */
  function restore() {
    const a = attempts[id];
    if (!a) return;
    if (a.v === "shown") { giveUp(); return; }
    if (mode === "single" && Array.isArray(a.s) && a.s.length) {
      const el = optionAt(a.s[0]);
      if (el) { el.setAttribute("aria-pressed", "true"); finishSingle(a.s[0]); }
    } else if (mode === "multi" && Array.isArray(a.s)) {
      for (const i of a.s) { const el = optionAt(i); if (el) el.querySelector(".opt-box").checked = true; }
      finishMulti();
    } else if (mode === "value" && typeof a.s === "string") {
      input.value = a.s;
      finishValue();
    }
  }

  /* ---- wiring ---- */
  if (mode === "single") {
    for (const o of opts) o.addEventListener("click", () => {
      if (done) return;
      o.setAttribute("aria-pressed", "true");
      finishSingle(Number(o.dataset.i));
    });
  }
  if (mode === "multi") checkBtn.addEventListener("click", finishMulti);
  if (mode === "value") {
    checkBtn.addEventListener("click", finishValue);
    input.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); finishValue(); } });
  }
  giveBtn.addEventListener("click", giveUp);
  resetBtn.addEventListener("click", () => { reset(); (opts[0] || input || resetBtn).focus(); });

  // Number keys pick an option while the card has focus, as long as the reader is not typing.
  card.addEventListener("keydown", (ev) => {
    if (ev.target.tagName === "INPUT" && ev.target.type === "text") return;
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const n = Number(ev.key);
    if (!Number.isInteger(n) || n < 1 || n > opts.length) return;
    const el = optionAt(n - 1);
    if (!el || done) return;
    ev.preventDefault();
    if (mode === "single") { el.focus(); el.setAttribute("aria-pressed", "true"); finishSingle(n - 1); }
    if (mode === "multi") { const b = el.querySelector(".opt-box"); b.checked = !b.checked; b.focus(); }
  });

  restore();
  return { id, isDone: () => done };
}

/* ---------- page ------------------------------------------------------------------------------- */

function init() {
  const cards = [...document.querySelectorAll(".q-card[data-mode]")];
  if (!cards.length) return;

  const counter = document.getElementById("attempt-count");
  const page = {
    refresh() {
      if (!counter) return;
      const n = cards.filter((c) => attempts[c.dataset.q]).length;
      counter.textContent = n ? `Attempted ${n} / ${cards.length}` : "";
      counter.hidden = n === 0;
    },
  };

  const live = [];
  for (const c of cards) { const h = setUpCard(c, page); if (h) live.push(h); }

  const clearAll = document.getElementById("attempt-clear");
  if (clearAll) {
    clearAll.addEventListener("click", () => {
      for (const c of cards) {
        const b = c.querySelector(".q-reset");
        if (b && !b.classList.contains("hidden")) b.click();
      }
    });
  }
  page.refresh();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
