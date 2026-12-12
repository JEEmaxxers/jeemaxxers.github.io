/**
 * The test simulator's engine.
 *
 * Everything happens in the browser: the paper is drawn here from the static question pool, the
 * clock runs here, the marking is done here against each question's own scheme, and the attempt is
 * stored here in localStorage. There is no server and no account, so nothing about an attempt ever
 * leaves the device.
 *
 * Two rules shape the code:
 *
 *  1. No answer may be visible before the paper is submitted. The pool JSON carries answers because
 *     the marking is local, but nothing in the DOM says which option is right until `submit()` has
 *     run — no class, no attribute, no hidden element, no tooltip. The audit checks the built page
 *     for exactly that.
 *  2. The paper must be the real one. Sections, counts, durations and marking come from the exam's
 *     own format (see src/lib/exam-format.mjs), and a JEE Advanced question is marked by the scheme
 *     of the paper it came from, partial credit included.
 */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const root = $("#sim");
const EXAM = root.dataset.exam;
const EXAM_NAME = root.dataset.examName;
const FORMAT = JSON.parse(root.dataset.format);
const params = new URLSearchParams(location.search);

const STORE_TESTS = "jeemaxxers.tests.v1";
const STORE_SEEN = "jeemaxxers.seen.v1";

const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || "") ?? fallback; } catch { return fallback; }
};
const writeStore = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode, quota */ }
};

const n = (x) => x.toLocaleString("en-IN");
const signed = (m) => (m > 0 ? `+${m}` : `${m}`);
const clock = (secs) => {
  const s = Math.max(0, Math.round(secs));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const pad = (x) => String(x).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
};

/* ---------- drawing the paper ------------------------------------------------------------------ */

/** Weighted pick without replacement: a chapter's chance of being drawn is its share of the real
 *  papers, so a mock looks like the exam rather than like the pool. */
function weightedChapter(buckets) {
  const live = buckets.filter((b) => b.left.length);
  if (!live.length) return null;
  const total = live.reduce((a, b) => a + Math.max(b.weight, 0.01), 0);
  let r = Math.random() * total;
  for (const b of live) { r -= Math.max(b.weight, 0.01); if (r <= 0) return b; }
  return live[live.length - 1];
}

/** Prefer a question the reader has not seen recently; fall back rather than fail. */
function takeOne(bucket, seen) {
  const fresh = bucket.left.filter((q) => !seen.has(q.id));
  const from = fresh.length ? fresh : bucket.left;
  const q = from[Math.floor(Math.random() * from.length)];
  bucket.left = bucket.left.filter((x) => x.id !== q.id);
  return q;
}

function draw(catalogue, chapters, { subject, format, chapterIds, count }, seen) {
  const weightOf = Object.fromEntries(chapters.map((c) => [c.chapter, c.weight ?? 1]));
  const wanted = catalogue.filter((q) =>
    q.e === EXAM &&
    (!subject || q.s === subject) &&
    (!format || q.f === format) &&
    (!chapterIds?.length || chapterIds.includes(q.c)));
  const byChapter = new Map();
  for (const q of wanted) {
    if (!byChapter.has(q.c)) byChapter.set(q.c, { chapter: q.c, weight: weightOf[q.c] ?? 1, left: [] });
    byChapter.get(q.c).left.push(q);
  }
  const buckets = [...byChapter.values()];
  const out = [];
  while (out.length < count) {
    const b = weightedChapter(buckets);
    if (!b) break;                       // pool exhausted: a short paper is honest, a repeat is not
    out.push(takeOne(b, seen));
  }
  return out;
}

/* ---------- the paper the reader asked for ----------------------------------------------------- */

function plan() {
  const mode = params.get("m") || "full";
  const minutes = Number(params.get("t")) || null;
  const count = Number(params.get("n")) || null;
  const chapterIds = (params.get("c") || "").split(",").filter(Boolean);
  const subject = params.get("s") || null;
  return { mode, minutes, count, chapterIds, subject };
}

async function buildPaper(cfg) {
  const index = await fetch("/test-pool/index.json").then((r) => r.json());
  const seen = new Set(readStore(STORE_SEEN, []));
  const chapters = index.chapters.filter((c) => c.exam === EXAM);
  let picks = [];

  if (cfg.mode === "full") {
    for (const sec of FORMAT.sections)
      for (const g of sec.groups)
        picks.push(...draw(index.questions, chapters, { subject: sec.subject, format: g.format, count: g.count }, seen));
  } else {
    picks = draw(index.questions, chapters, {
      subject: cfg.subject,
      chapterIds: cfg.chapterIds,
      count: cfg.count || 20,
    }, seen);
  }

  // Fetch only the chapters this paper actually uses.
  const chunks = [...new Set(picks.map((p) => p.k))];
  const loaded = await Promise.all(chunks.map((k) => fetch(`/test-pool/c/${k}.json`).then((r) => r.json())));
  const byId = new Map();
  for (const list of loaded) for (const q of list) byId.set(q.id, q);

  const paper = picks.map((p) => byId.get(p.id)).filter(Boolean);
  // Keep a full mock in exam order: subject by subject, and inside a subject by question type.
  if (cfg.mode === "full") {
    const subjOrder = FORMAT.sections.map((s) => s.subject);
    const fmtOrder = ["single", "multi", "numerical", "matrix", "paragraph"];
    paper.sort((a, b) => subjOrder.indexOf(a.subject) - subjOrder.indexOf(b.subject) ||
                         fmtOrder.indexOf(a.format) - fmtOrder.indexOf(b.format));
  }
  return paper;
}

/* ---------- state ------------------------------------------------------------------------------ */

const state = {
  paper: [],
  i: 0,
  answers: new Map(),     // id -> { value, at }
  marked: new Set(),
  visited: new Set(),
  spent: new Map(),       // id -> seconds
  startedAt: 0,
  lastTick: 0,
  endsAt: 0,
  submitted: false,
  timer: null,
};

const current = () => state.paper[state.i];

/* ---------- rendering the question ------------------------------------------------------------- */

function renderQuestion() {
  const q = current();
  if (!q) return;
  state.visited.add(q.id);

  $("#q-pos").textContent = `Question ${state.i + 1} of ${state.paper.length}`;
  $("#q-meta").textContent = `${EXAM_NAME} ${q.year} · ${q.chapterName}`;
  $("#q-marks").textContent = q.marking.w
    ? `${signed(q.marking.f)} / ${signed(q.marking.w)}`
    : `${signed(q.marking.f)} · no negative`;

  const body = $("#q-body");
  body.innerHTML = q.html + (q.svg ? `<div class="qfig mt-3">${q.svg}</div>` : "");

  const box = $("#q-answer");
  const saved = state.answers.get(q.id);
  const mode = q.answer.mode;

  if (mode === "value") {
    box.innerHTML = `
      <label class="flex flex-wrap items-center gap-2 text-sm">
        <span class="font-medium text-slate-700 dark:text-slate-300">Your answer</span>
        <input id="q-input" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"
               class="w-40 rounded-md border border-slate-300 px-2.5 py-1.5 text-sm focus:border-sky-500
                      focus:outline-none focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-900" />
      </label>`;
    const input = $("#q-input");
    input.value = saved?.value ?? "";
    input.addEventListener("input", () => setAnswer(q.id, input.value.trim() || null));
  } else {
    const multi = mode === "multi";
    box.innerHTML = `<ol class="grid gap-1.5 sm:grid-cols-2">${q.options.map((o, i) => `
      <li>
        <${multi ? "label" : "button type=\"button\""} class="opt" data-i="${i}">
          ${multi ? `<input type="checkbox" class="opt-box" data-i="${i}" />` : ""}
          <span class="opt-key" aria-hidden="true">${i + 1}</span>
          <span class="opt-body">${o}${q.optionSvgs?.[i] ? `<span class="qfig qfig-sm mt-1 block">${q.optionSvgs[i]}</span>` : ""}</span>
        </${multi ? "label" : "button"}>
      </li>`).join("")}</ol>`;

    if (multi) {
      const chosen = new Set(saved?.value ?? []);
      for (const b of $$(".opt-box", box)) {
        b.checked = chosen.has(Number(b.dataset.i));
        b.addEventListener("change", () => {
          const picked = $$(".opt-box", box).filter((x) => x.checked).map((x) => Number(x.dataset.i));
          setAnswer(q.id, picked.length ? picked : null);
        });
      }
    } else {
      for (const b of $$("button.opt", box)) {
        const i = Number(b.dataset.i);
        b.setAttribute("aria-pressed", String(saved?.value === i));
        b.classList.toggle("opt-picked", saved?.value === i);
        b.addEventListener("click", () => {
          const same = state.answers.get(q.id)?.value === i;
          setAnswer(q.id, same ? null : i);      // clicking the chosen option again clears it
          for (const other of $$("button.opt", box)) {
            const on = !same && Number(other.dataset.i) === i;
            other.classList.toggle("opt-picked", on);
            other.setAttribute("aria-pressed", String(on));
          }
        });
      }
    }
  }

  $("#q-mark").textContent = state.marked.has(q.id) ? "Unmark review" : "Mark for review";
  $("#q-prev").disabled = state.i === 0;
  $("#q-next").disabled = state.i === state.paper.length - 1;
  paintPalette();
}

function setAnswer(id, value) {
  if (value === null || value === undefined || value === "") state.answers.delete(id);
  else state.answers.set(id, { value });
  paintPalette();
}

/* ---------- palette ---------------------------------------------------------------------------- */

function buildPalette() {
  $("#palette").innerHTML = state.paper.map((q, i) =>
    `<button type="button" class="pal" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("");
  $("#palette").addEventListener("click", (ev) => {
    const b = ev.target.closest(".pal");
    if (!b) return;
    tick();
    state.i = Number(b.dataset.i);
    renderQuestion();
    $("#q-body").scrollIntoView({ block: "nearest" });
  });
}

function statusOf(q) {
  const answered = state.answers.has(q.id);
  const marked = state.marked.has(q.id);
  if (marked && answered) return "answered-marked";
  if (marked) return "marked";
  if (answered) return "answered";
  return state.visited.has(q.id) ? "seen" : "new";
}

function paintPalette() {
  const counts = { answered: 0, seen: 0, marked: 0, new: 0, "answered-marked": 0 };
  $$(".pal").forEach((b, i) => {
    const s = statusOf(state.paper[i]);
    b.dataset.state = s;
    b.setAttribute("aria-current", i === state.i ? "true" : "false");
    counts[s]++;
  });
  $("#c-answered").textContent = counts.answered + counts["answered-marked"];
  $("#c-marked").textContent = counts.marked + counts["answered-marked"];
  $("#c-seen").textContent = counts.seen;
  $("#c-new").textContent = counts.new;
}

/* ---------- the clock -------------------------------------------------------------------------- */

function tick() {
  const now = Date.now();
  const q = current();
  if (q && !state.submitted) {
    const add = (now - state.lastTick) / 1000;
    state.spent.set(q.id, (state.spent.get(q.id) || 0) + add);
  }
  state.lastTick = now;
}

function startClock(minutes) {
  state.startedAt = Date.now();
  state.lastTick = state.startedAt;
  state.endsAt = state.startedAt + minutes * 60 * 1000;
  state.timer = setInterval(() => {
    const left = (state.endsAt - Date.now()) / 1000;
    const el = $("#timer");
    el.textContent = clock(left);
    el.classList.toggle("text-rose-600", left < 300);
    el.classList.toggle("dark:text-rose-400", left < 300);
    if (left <= 0) submit(true);
  }, 1000);
}

/* ---------- marking ---------------------------------------------------------------------------- */

function valueMatches(typed, target, tol) {
  const v = Number(String(typed).trim());
  if (!Number.isFinite(v)) return false;
  if (Number.isFinite(tol) && tol > 0) return Math.abs(v - target) <= tol + 1e-9;
  return Math.abs(v - target) < 1e-9;
}

/** Marks for one question, under its own paper's scheme, with partial credit where that scheme
 *  allows it and with every answer the official key accepts treated as right. */
function score(q, given) {
  const m = q.marking;
  const a = q.answer;
  if (given === undefined || given === null) return { marks: 0, verdict: "skipped" };

  if (a.mode === "value") {
    const ok = a.accept.some((t) => valueMatches(given, t, q.answer.tol));
    return { marks: ok ? m.f : m.w, verdict: ok ? "correct" : "wrong" };
  }
  if (a.mode === "single") {
    const ok = a.accept.includes(given);
    return { marks: ok ? m.f : m.w, verdict: ok ? "correct" : "wrong" };
  }
  if (a.mode === "multi") {
    const chosen = [...given].sort((x, y) => x - y);
    let best = { marks: m.w, verdict: "wrong" };
    for (const set of a.accept) {
      const right = [...set].sort((x, y) => x - y);
      const wrong = chosen.filter((i) => !right.includes(i)).length;
      const hit = chosen.filter((i) => right.includes(i)).length;
      let got;
      if (wrong) got = { marks: m.w, verdict: "wrong" };
      else if (hit === right.length) got = { marks: m.f, verdict: "correct" };
      else {
        const tier = (k) => m.p.find(([t]) => t === k)?.[1];
        const v = right.length === 4 && hit === 3 ? tier(3)
                : right.length >= 3 && hit === 2 ? tier(2)
                : right.length >= 2 && hit === 1 ? tier(1)
                : undefined;
        got = v === undefined ? { marks: 0, verdict: "wrong" } : { marks: v, verdict: "partial" };
      }
      if (got.marks > best.marks) best = got;
    }
    return best;
  }
  return { marks: 0, verdict: "skipped" };
}

/* ---------- submit and results ------------------------------------------------------------------ */

async function submit(auto = false) {
  if (state.submitted) return;
  if (!auto) {
    const left = state.paper.length - state.answers.size;
    const ok = confirm(left
      ? `Submit now? ${left} question${left === 1 ? " is" : "s are"} still unanswered.`
      : "Submit the paper now?");
    if (!ok) return;
  }
  tick();
  state.submitted = true;
  clearInterval(state.timer);

  const rows = state.paper.map((q) => {
    const given = state.answers.get(q.id)?.value;
    const { marks, verdict } = score(q, given);
    return { q, given, marks, verdict, seconds: state.spent.get(q.id) || 0 };
  });

  const seen = new Set(readStore(STORE_SEEN, []));
  for (const r of rows) seen.add(r.q.id);
  writeStore(STORE_SEEN, [...seen].slice(-400));

  const total = rows.reduce((a, r) => a + r.marks, 0);
  const maxMarks = rows.reduce((a, r) => a + r.q.marking.f, 0);
  const attempted = rows.filter((r) => r.verdict !== "skipped").length;
  const correct = rows.filter((r) => r.verdict === "correct").length;
  const partial = rows.filter((r) => r.verdict === "partial").length;
  const wrong = rows.filter((r) => r.verdict === "wrong").length;
  const usedSecs = Math.round((Date.now() - state.startedAt) / 1000);

  writeStore(STORE_TESTS, [...readStore(STORE_TESTS, []), {
    at: new Date().toISOString(), exam: EXAM, mode: plan().mode,
    questions: rows.length, marks: total, max: maxMarks, correct, wrong, partial, seconds: usedSecs,
  }].slice(-50));

  showResults(rows, { total, maxMarks, attempted, correct, partial, wrong, usedSecs, auto });
}

function chapterBreakdown(rows) {
  const by = new Map();
  for (const r of rows) {
    const k = r.q.chapter;
    if (!by.has(k)) by.set(k, { name: r.q.chapterName, chapter: k, subject: r.q.subject, n: 0, correct: 0, marks: 0, max: 0, seconds: 0, url: r.q.url });
    const c = by.get(k);
    c.n++; c.marks += r.marks; c.max += r.q.marking.f; c.seconds += r.seconds;
    if (r.verdict === "correct") c.correct++;
  }
  return [...by.values()].sort((a, b) => a.marks / a.max - b.marks / b.max);
}

const chapterSlug = (id) => id.replace(/\./g, "-");

function showResults(rows, s) {
  $("#sim-test").hidden = true;
  $("#sim-results").hidden = false;
  document.title = `Result — ${EXAM_NAME} test | JEE MAXXERS`;

  const pct = s.maxMarks ? Math.round((s.total / s.maxMarks) * 100) : 0;
  const accuracy = s.attempted ? Math.round((s.correct / s.attempted) * 100) : 0;

  $("#r-head").innerHTML = `
    ${s.auto ? '<p class="mb-3 text-sm font-medium text-amber-700 dark:text-amber-400">Time ran out, so the paper was submitted for you.</p>' : ""}
    <div class="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
      <div class="bg-white p-4 dark:bg-slate-900"><div class="stat-value mark-top">${s.total}<span class="text-base font-semibold text-slate-500">/${s.maxMarks}</span></div><div class="mt-1 text-xs text-slate-600 dark:text-slate-400">marks (${pct}%)</div></div>
      <div class="bg-white p-4 dark:bg-slate-900"><div class="stat-value">${accuracy}%</div><div class="mt-1 text-xs text-slate-600 dark:text-slate-400">accuracy on ${s.attempted} attempted</div></div>
      <div class="bg-white p-4 dark:bg-slate-900"><div class="stat-value">${s.correct}<span class="text-base font-semibold text-slate-500"> / ${rows.length}</span></div><div class="mt-1 text-xs text-slate-600 dark:text-slate-400">correct${s.partial ? `, ${s.partial} partly` : ""}, ${s.wrong} wrong</div></div>
      <div class="bg-white p-4 dark:bg-slate-900"><div class="stat-value">${clock(s.usedSecs)}</div><div class="mt-1 text-xs text-slate-600 dark:text-slate-400">used · ${clock(s.usedSecs / Math.max(rows.length, 1))} a question</div></div>
    </div>`;

  const chapters = chapterBreakdown(rows);
  $("#r-chapters").innerHTML = `
    <table class="w-full border-collapse text-sm">
      <thead><tr class="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <th class="border-b border-slate-200 py-2 pr-3 dark:border-slate-700">Chapter</th>
        <th class="border-b border-slate-200 py-2 pr-3 text-right dark:border-slate-700">Correct</th>
        <th class="border-b border-slate-200 py-2 pr-3 text-right dark:border-slate-700">Marks</th>
        <th class="border-b border-slate-200 py-2 pr-3 text-right dark:border-slate-700">Time</th>
        <th class="border-b border-slate-200 py-2 dark:border-slate-700">Revise</th>
      </tr></thead>
      <tbody>${chapters.map((c) => `
        <tr>
          <td class="border-b border-slate-100 py-2 pr-3 font-medium text-slate-800 dark:border-slate-800 dark:text-slate-200">${c.name}</td>
          <td class="border-b border-slate-100 py-2 pr-3 text-right dark:border-slate-800">${c.correct}/${c.n}</td>
          <td class="border-b border-slate-100 py-2 pr-3 text-right dark:border-slate-800">${c.marks}/${c.max}</td>
          <td class="border-b border-slate-100 py-2 pr-3 text-right text-slate-500 dark:border-slate-800 dark:text-slate-400">${clock(c.seconds)}</td>
          <td class="border-b border-slate-100 py-2 text-xs dark:border-slate-800">
            <a class="text-sky-700 hover:underline dark:text-sky-400" href="/${EXAM}/formulas/${chapterSlug(c.chapter)}/">Formulas</a> ·
            <a class="text-sky-700 hover:underline dark:text-sky-400" href="/concepts/">Concepts</a> ·
            <a class="text-sky-700 hover:underline dark:text-sky-400" href="${c.url.split("#")[0]}">Solved PYQs</a>
          </td>
        </tr>`).join("")}</tbody>
    </table>`;

  const weak = chapters.filter((c) => c.marks / c.max < 0.6).slice(0, 5);
  $("#r-weak").innerHTML = weak.length
    ? `<h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Where the marks went</h2>
       <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">The chapters this paper caught you on, weakest first.</p>
       <ul class="mt-3 space-y-2 text-sm">${weak.map((c) => `
         <li class="surface flex flex-wrap items-center justify-between gap-2 p-3">
           <span class="font-medium text-slate-800 dark:text-slate-200">${c.name}</span>
           <span class="text-slate-500 dark:text-slate-400">${c.marks}/${c.max} marks · ${c.correct} of ${c.n} right</span>
           <span class="text-xs">
             <a class="text-sky-700 hover:underline dark:text-sky-400" href="/${EXAM}/formulas/${chapterSlug(c.chapter)}/">Formula sheet</a> ·
             <a class="text-sky-700 hover:underline dark:text-sky-400" href="${c.url.split("#")[0]}">Solved questions</a> ·
             <a class="text-sky-700 hover:underline dark:text-sky-400" href="/${EXAM}/test-simulator/run/?m=chapter&c=${c.chapter}&n=10&t=15">Retest this chapter</a>
           </span>
         </li>`).join("")}</ul>`
    : `<p class="text-sm text-slate-600 dark:text-slate-400">No chapter fell below 60% in this paper.</p>`;

  renderReview(rows);
  $("#sim-results").scrollIntoView({ block: "start" });
}

async function renderReview(rows) {
  // Solutions live in their own files, so sitting a paper never downloads them.
  const needed = [...new Set(rows.map((r) => chunkOf(r.q)))];
  const loaded = await Promise.all(needed.map((k) =>
    fetch(`/test-pool/s/${k}.json`).then((r) => r.json()).catch(() => ({}))));
  const solutions = Object.assign({}, ...loaded);

  $("#r-review").innerHTML = rows.map((r, i) => {
    const q = r.q;
    const verdict = { correct: ["Correct", "text-emerald-700 dark:text-emerald-400"],
                      partial: ["Partly correct", "text-amber-700 dark:text-amber-400"],
                      wrong: ["Incorrect", "text-rose-700 dark:text-rose-400"],
                      skipped: ["Not attempted", "text-slate-500 dark:text-slate-400"] }[r.verdict];
    const yours = r.given === undefined || r.given === null ? "—"
      : Array.isArray(r.given) ? r.given.map((x) => `(${x + 1})`).join(", ")
      : q.answer.mode === "single" ? `(${r.given + 1})` : String(r.given);
    return `
      <li class="surface p-4">
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="font-medium text-slate-600 dark:text-slate-300">Q${i + 1} · ${q.chapterName} · ${EXAM_NAME} ${q.year}</span>
          <span class="ml-auto font-semibold ${verdict[1]}">${verdict[0]} ${signed(r.marks)}</span>
        </div>
        <div class="qbody mt-2 text-slate-800 dark:text-slate-200">${q.html}</div>
        ${q.svg ? `<div class="qfig mt-3">${q.svg}</div>` : ""}
        ${q.options.length ? `<ol class="mt-3 grid gap-1.5 sm:grid-cols-2">${q.options.map((o, oi) => {
          const right = q.answer.mode === "multi" ? q.answer.accept.some((set) => set.includes(oi))
                      : q.answer.mode === "single" ? q.answer.accept.includes(oi) : false;
          const picked = Array.isArray(r.given) ? r.given.includes(oi) : r.given === oi;
          const mark = picked && right ? "chosen-right" : picked ? "chosen-wrong" : right ? "missed" : "";
          return `<li><div class="opt" data-mark="${mark}"><span class="opt-key">${oi + 1}</span><span class="opt-body">${o}</span></div></li>`;
        }).join("")}</ol>` : ""}
        <p class="mt-3 text-sm"><span class="font-semibold text-slate-900 dark:text-white">Your answer:</span> ${yours}
          <span class="ml-3 font-semibold text-slate-900 dark:text-white">Answer:</span> ${q.answer.text || "—"}
          <span class="ml-3 text-xs text-slate-500 dark:text-slate-400">${clock(r.seconds)} spent</span></p>
        <details class="mt-2">
          <summary class="cursor-pointer text-sm font-medium text-sky-700 hover:underline dark:text-sky-400">Show the solution</summary>
          <div class="qbody mt-2 border-t border-slate-200 pt-3 text-slate-700 dark:border-slate-800 dark:text-slate-300">
            ${solutions[q.id] || `<p>Read it on <a class="text-sky-700 underline dark:text-sky-400" href="${q.url}">the question's page</a>.</p>`}
          </div>
        </details>
      </li>`;
  }).join("");
}

/** A question's chunk file name, rebuilt from the url it carries (/exam/solved-pyq/subject/chapter/...). */
function chunkOf(q) {
  const parts = q.url.split("/").filter(Boolean);     // exam, solved-pyq, subject, chapter, subtopic
  return `${parts[0]}__${parts[2]}__${parts[3]}`;
}

/* ---------- wiring ------------------------------------------------------------------------------ */

function wire() {
  $("#q-next").addEventListener("click", () => { tick(); state.i = Math.min(state.i + 1, state.paper.length - 1); renderQuestion(); });
  $("#q-prev").addEventListener("click", () => { tick(); state.i = Math.max(state.i - 1, 0); renderQuestion(); });
  $("#q-clear").addEventListener("click", () => { setAnswer(current().id, null); renderQuestion(); });
  $("#q-mark").addEventListener("click", () => {
    const id = current().id;
    state.marked.has(id) ? state.marked.delete(id) : state.marked.add(id);
    renderQuestion();
  });
  $("#q-submit").addEventListener("click", () => submit(false));
  $("#r-again").addEventListener("click", () => location.reload());

  document.addEventListener("keydown", (ev) => {
    if (state.submitted) return;
    const typing = ev.target.matches("input, textarea");
    if (ev.key === "ArrowRight" && !typing) $("#q-next").click();
    if (ev.key === "ArrowLeft" && !typing) $("#q-prev").click();
    if (!typing && /^[1-9]$/.test(ev.key)) {
      const opt = $$("#q-answer .opt")[Number(ev.key) - 1];
      if (opt) (opt.querySelector(".opt-box") ? opt.querySelector(".opt-box").click() : opt.click());
    }
  });

  window.addEventListener("beforeunload", (ev) => {
    if (!state.submitted && state.paper.length) { ev.preventDefault(); ev.returnValue = ""; }
  });
}

async function start() {
  const cfg = plan();
  try {
    state.paper = await buildPaper(cfg);
  } catch {
    $("#sim-loading").innerHTML = `<p class="text-sm text-rose-700 dark:text-rose-400">The question pool could not be loaded. Check your connection and reload.</p>`;
    return;
  }
  if (!state.paper.length) {
    $("#sim-loading").innerHTML = `<p class="text-sm">There are no published questions for that selection yet. <a class="text-sky-700 underline dark:text-sky-400" href="/${EXAM}/test-simulator/">Pick another test</a>.</p>`;
    return;
  }
  const minutes = cfg.minutes || FORMAT.minutes;
  $("#sim-loading").hidden = true;
  $("#sim-test").hidden = false;
  $("#t-title").textContent = cfg.mode === "full" ? `${EXAM_NAME} full mock`
    : cfg.mode === "subject" ? `${EXAM_NAME} subject test`
    : cfg.mode === "chapter" ? `${EXAM_NAME} chapter test`
    : `${EXAM_NAME} custom test`;
  $("#t-sub").textContent = `${state.paper.length} questions · ${minutes} minutes · marked by the real scheme`;
  buildPalette();
  renderQuestion();
  startClock(minutes);
  wire();
}

start();
