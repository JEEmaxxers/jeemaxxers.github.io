/**
 * Solved PYQs — figure shorthand for circuits, logic gates and digital waveforms.
 *
 * Physics questions lean on three kinds of line drawing that are tedious and error-prone to write
 * out by hand: a circuit loop with components on it, a network of logic gates, and a digital
 * waveform. Each is declared here as a small spec and drawn into plain generated SVG, so a record
 * never holds anything but ordinary markup and the drawings stay consistent across questions.
 *
 * Every figure is stroked in currentColor, so it follows the page text in light and dark alike.
 *
 *   { kind: "circuit", w, h, wires: [[[x,y],…]], elements: [{ type, x, y, dir, len, label }] }
 *   { kind: "logic",   w, h, gates: [{ id, type, x, y }], wires: [["a.out", [x,y], "b.in0"]] }
 *   { kind: "wave",    w, h, traces: [{ label, levels: [[t, 0|1], …] }] }
 */

const n2 = (v) => (Math.round(v * 100) / 100).toString();
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const seg = (x1, y1, x2, y2) => `<path d="M ${n2(x1)} ${n2(y1)} L ${n2(x2)} ${n2(y2)}"/>`;
const path = (d, extra = "") => `<path d="${d}"${extra ? " " + extra : ""}/>`;

/** `R_S` and `V_{CC}` become real subscripts; `x^2` a superscript. */
function tspans(t, size) {
  const small = Math.round(size * 0.74);
  let out = "";
  for (let i = 0; i < t.length; ) {
    const c = t[i];
    if ((c === "_" || c === "^") && i + 1 < t.length) {
      let body;
      if (t[i + 1] === "{") {
        const j = t.indexOf("}", i + 2);
        body = t.slice(i + 2, j < 0 ? t.length : j);
        i = j < 0 ? t.length : j + 1;
      } else {
        body = t[i + 1];
        i += 2;
      }
      const dy = c === "_" ? size * 0.26 : -size * 0.4;
      out += `<tspan font-size="${small}" dy="${n2(dy)}">${esc(body)}</tspan><tspan dy="${n2(-dy)}"> </tspan>`;
      continue;
    }
    let j = i;
    while (j < t.length && t[j] !== "_" && t[j] !== "^") j++;
    out += esc(t.slice(i, j));
    i = j;
  }
  return out;
}

function txt(x, y, t, anchor = "middle", size = 13, italic = false) {
  return (
    `<text x="${n2(x)}" y="${n2(y)}" text-anchor="${anchor}" dominant-baseline="middle"` +
    ` font-size="${size}"${italic ? ' font-style="italic"' : ""} fill="currentColor" stroke="none">` +
    `${tspans(String(t), size)}</text>`
  );
}

function arrow(a, b, head = 7) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const t = [b[0] - ux * head, b[1] - uy * head];
  return (
    seg(a[0], a[1], b[0], b[1]) +
    path(
      `M ${n2(b[0])} ${n2(b[1])} L ${n2(t[0] + px * 3.6)} ${n2(t[1] + py * 3.6)} ` +
        `L ${n2(t[0] - px * 3.6)} ${n2(t[1] - py * 3.6)} Z`,
      'fill="currentColor"'
    )
  );
}

function wrap(spec, body, w, h) {
  const title = spec.title ? `<title>${esc(spec.title)}</title>` : "";
  const aria = spec.title ? ` role="img" aria-label="${esc(spec.title)}"` : "";
  return (
    `<svg viewBox="0 0 ${n2(w)} ${n2(h)}" xmlns="http://www.w3.org/2000/svg"${aria}` +
    ` fill="none" stroke="currentColor" stroke-width="${spec.strokeWidth ?? 1.5}" stroke-linecap="round"` +
    ` stroke-linejoin="round">${title}${body.join("")}</svg>`
  );
}

const polyline = (pts) =>
  path(pts.map((p, i) => `${i ? "L" : "M"} ${n2(p[0])} ${n2(p[1])}`).join(" "));

/* ── two-terminal components, drawn left-to-right about the origin ─────────────────────────── */

const TRI = 'fill="currentColor"';

const ELEM = {
  wire: (L) => [seg(-L / 2, 0, L / 2, 0)],
  res: (L) => {
    const a = -11, step = 22 / 6;
    let d = `M ${a} 0`;
    for (let k = 0; k < 6; k++) d += ` L ${n2(a + step * (k + 0.5))} ${k % 2 ? 6 : -6}`;
    d += ` L ${a + 22} 0`;
    return [seg(-L / 2, 0, a, 0), path(d), seg(11, 0, L / 2, 0)];
  },
  // Inductor: four semicircular bumps, sized to whatever lead length the spec asks for.
  ind: (L) => {
    const w = Math.max(16, Math.min(40, L - 8)), r = w / 8;
    let d = `M ${n2(-w / 2)} 0`;
    for (let k = 0; k < 4; k++) d += ` a ${n2(r)} ${n2(r)} 0 0 1 ${n2(2 * r)} 0`;
    return [seg(-L / 2, 0, -w / 2, 0), path(d), seg(w / 2, 0, L / 2, 0)];
  },
  // Open switch: two contacts with the blade lifted off the right one.
  sw: (L) => [
    seg(-L / 2, 0, -8, 0),
    path("M -8 0 L 7 -11"),
    `<circle cx="-8" cy="0" r="2.6" fill="currentColor"/>`,
    `<circle cx="8" cy="0" r="2.6" fill="currentColor"/>`,
    seg(8, 0, L / 2, 0),
  ],
  diode: (L) => [
    seg(-L / 2, 0, -5, 0),
    path("M -5 -7 L -5 7 L 5 0 Z", TRI),
    seg(5, -7, 5, 7),
    seg(5, 0, L / 2, 0),
  ],
  zener: (L) => [
    seg(-L / 2, 0, -5, 0),
    path("M -5 -7 L -5 7 L 5 0 Z", TRI),
    path("M 1 -11 L 5 -7 L 5 7 L 9 11"),
    seg(5, 0, L / 2, 0),
  ],
  led: (L) => [
    seg(-L / 2, 0, -5, 0),
    path("M -5 -7 L -5 7 L 5 0 Z", TRI),
    seg(5, -7, 5, 7),
    seg(5, 0, L / 2, 0),
    path("M -4 -10 L 2 -17 M -1 -17 L 2 -17 L 2 -14"),
    path("M 2 -10 L 8 -17 M 5 -17 L 8 -17 L 8 -14"),
  ],
  cap: (L) => [seg(-L / 2, 0, -3, 0), seg(-3, -10, -3, 10), seg(3, -10, 3, 10), seg(3, 0, L / 2, 0)],
  batt: (L) => [seg(-L / 2, 0, -3, 0), seg(-3, -11, -3, 11), seg(3, -6, 3, 6), seg(3, 0, L / 2, 0)],
  ac: (L) => [
    seg(-L / 2, 0, -11, 0),
    `<circle cx="0" cy="0" r="11"/>`,
    path("M -6 0 Q -3 -7 0 0 Q 3 7 6 0"),
    seg(11, 0, L / 2, 0),
  ],
};

function element(e) {
  const L = e.len ?? 36;
  const parts = (ELEM[e.type] ?? ELEM.wire)(L, e);
  let rot = e.dir === "v" ? 90 : 0;
  if (e.flip) rot += 180;
  return `<g transform="translate(${n2(e.x)},${n2(e.y)}) rotate(${rot})">${parts.join("")}</g>`;
}

function decorations(spec, out) {
  for (const w of spec.wires ?? []) out.push(polyline(w));
  for (const e of spec.elements ?? []) {
    out.push(element(e));
    if (e.label !== undefined)
      out.push(
        txt(e.x + (e.lx ?? 0), e.y + (e.ly ?? -18), e.label, e.anchor ?? "middle", e.size ?? 13, !!e.italic)
      );
  }
  for (const d of spec.dots ?? [])
    out.push(`<circle cx="${n2(d[0])}" cy="${n2(d[1])}" r="3" fill="currentColor"/>`);
  for (const t of spec.terms ?? [])
    out.push(`<circle cx="${n2(t[0])}" cy="${n2(t[1])}" r="3.2"/>`);
  for (const a of spec.arrows ?? []) out.push(arrow(a.from, a.to));
  // A raw path, for the one-off curve a spec cannot name: a sine, a ground symbol, a plain box.
  for (const p of spec.paths ?? [])
    out.push(typeof p === "string" ? path(p) : path(p.d, p.attr ?? ""));
  for (const t of spec.texts ?? [])
    out.push(txt(t.x, t.y, t.text, t.anchor ?? "middle", t.size ?? 13, !!t.italic));
}

function renderCircuit(spec) {
  const out = [];
  decorations(spec, out);
  return wrap(spec, out, spec.w, spec.h);
}

/* ── logic gates ───────────────────────────────────────────────────────────────────────────── */

const BUBBLE = new Set(["nand", "nor", "xnor", "not"]);
const ORLIKE = new Set(["or", "nor", "xor", "xnor"]);

function geom(g) {
  const slim = g.type === "not" || g.type === "buf";
  const w = g.w ?? (slim ? 30 : 40);
  const h = g.h ?? (slim ? 28 : 36);
  const bub = BUBBLE.has(g.type);
  const inX = (i) => g.x - ((g.inv ?? []).includes(i) ? 8 : 0);
  return {
    w, h, bub,
    out: [g.x + w + (bub ? 8 : 0), g.y + h / 2],
    in0: [inX(0), g.y + h * 0.27],
    in1: [inX(1), g.y + h * 0.73],
    in: [inX(0), g.y + h / 2],
  };
}

function gate(g) {
  const { w, h, bub } = geom(g);
  const { x, y } = g;
  const out = [];
  if (g.type === "not" || g.type === "buf") {
    out.push(path(`M ${x} ${y} L ${n2(x + w)} ${n2(y + h / 2)} L ${x} ${n2(y + h)} Z`));
  } else if (ORLIKE.has(g.type)) {
    out.push(
      path(
        `M ${x} ${y} Q ${n2(x + 0.6 * w)} ${y} ${n2(x + w)} ${n2(y + h / 2)} ` +
          `Q ${n2(x + 0.6 * w)} ${n2(y + h)} ${x} ${n2(y + h)} ` +
          `Q ${n2(x + 0.28 * w)} ${n2(y + h / 2)} ${x} ${y} Z`
      )
    );
    if (g.type === "xor" || g.type === "xnor")
      out.push(path(`M ${x - 6} ${y} Q ${n2(x + 0.28 * w - 6)} ${n2(y + h / 2)} ${x - 6} ${n2(y + h)}`));
  } else {
    const r = h / 2;
    out.push(
      path(
        `M ${x} ${y} H ${n2(x + w - r)} A ${n2(r)} ${n2(r)} 0 0 1 ${n2(x + w - r)} ${n2(y + h)} H ${x} Z`
      )
    );
  }
  if (bub) out.push(`<circle cx="${n2(x + w + 4)}" cy="${n2(y + h / 2)}" r="4"/>`);
  for (const i of g.inv ?? []) {
    const p = i === 1 ? geom(g).in1 : geom(g).in0;
    out.push(`<circle cx="${n2(p[0] + 4)}" cy="${n2(p[1])}" r="4"/>`);
  }
  if (g.name) out.push(txt(x + w / 2 - (ORLIKE.has(g.type) ? 4 : 2), y + h / 2, g.name, "middle", 11));
  return out;
}

function renderLogic(spec) {
  const gates = spec.gates ?? [];
  const byId = new Map(gates.map((g) => [g.id, g]));
  const resolve = (p) => {
    if (Array.isArray(p)) return p;
    const [id, pin] = String(p).split(".");
    const g = byId.get(id);
    if (!g) throw new Error(`circuit-svg: unknown gate "${id}"`);
    const a = geom(g)[pin];
    if (!a) throw new Error(`circuit-svg: unknown pin "${p}"`);
    return a;
  };
  const out = [];
  for (const w of spec.wires ?? []) out.push(polyline(w.map(resolve)));
  for (const g of gates) out.push(...gate(g));
  decorations({ ...spec, wires: [] }, out);
  return wrap(spec, out, spec.w, spec.h);
}

/* ── digital waveforms ─────────────────────────────────────────────────────────────────────── */

function renderWave(spec) {
  const x0 = spec.x0 ?? 40;
  const unit = spec.unit ?? 26;
  const rowH = spec.rowH ?? 44;
  const amp = spec.amp ?? 20;
  const top = spec.top ?? 20;
  const tmax = spec.tmax ?? 4;
  const traces = spec.traces ?? [];
  const out = [];
  const lastLo = top + (traces.length - 1) * rowH + amp;

  for (const t of spec.grid ?? [])
    out.push(
      path(`M ${n2(x0 + t * unit)} ${n2(top - 4)} V ${n2(lastLo + 10)}`, 'stroke-dasharray="3 3" opacity="0.5"')
    );

  traces.forEach((tr, i) => {
    const lo = top + i * rowH + amp;
    const hi = lo - amp;
    out.push(seg(x0, lo + 10, x0, hi - 12));
    out.push(arrow([x0, lo], [x0 + tmax * unit + 26, lo]));
    out.push(txt(x0 - 7, lo, spec.lo ?? "0", "end", 11));
    out.push(txt(x0 - 7, hi, spec.hi ?? "1", "end", 11));
    if (tr.label) out.push(txt(x0 - 22, (lo + hi) / 2, tr.label, "end", 13, true));
    out.push(txt(x0 + tmax * unit + 32, lo, spec.tlabel ?? "t", "start", 12, true));

    const pts = [];
    let prev = null;
    for (const [t, v] of tr.levels) {
      const X = x0 + t * unit;
      const Y = v ? hi : lo;
      if (prev !== null && prev !== Y) pts.push([X, prev]);
      pts.push([X, Y]);
      prev = Y;
    }
    if (prev !== null) pts.push([x0 + tmax * unit, prev]);
    out.push(path(pts.map((p, k) => `${k ? "L" : "M"} ${n2(p[0])} ${n2(p[1])}`).join(" "), 'stroke-width="2.2"'));
  });

  for (const t of spec.ticks ?? [])
    out.push(txt(x0 + t * unit + 4, lastLo + 11, String(t), "start", 11, true));

  decorations({ ...spec, wires: spec.extraWires ?? [] }, out);
  return wrap(spec, out, spec.w ?? x0 + tmax * unit + 60, spec.h ?? lastLo + 24);
}

export function renderCircuitSpec(spec) {
  if (spec.kind === "logic") return renderLogic(spec);
  if (spec.kind === "wave") return renderWave(spec);
  return renderCircuit(spec);
}
