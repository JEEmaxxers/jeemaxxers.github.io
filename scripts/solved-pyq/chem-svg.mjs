/**
 * Turns a small declarative "structure spec" into a plain SVG string.
 *
 * Organic questions are full of skeletal structures, and the house rule is that every figure on the
 * public site is drawn by us from primitives — never traced, never a crop. Writing each one as raw
 * markup is slow and easy to get subtly wrong, so a transcription patch instead carries an
 * `svg_spec` and this module renders it. The output is ordinary <path>/<line>/<text>, so it stays a
 * generated file as far as the audit is concerned.
 *
 * A spec looks like:
 *
 *   {
 *     "w": 420, "h": 180, "title": "4-bromoaniline",
 *     "rings": [{ "cx": 90, "cy": 90, "r": 34, "rot": -90, "double": [0, 2, 4] }],
 *     "bonds": [{ "a": "r0.0", "b": [90, 34] }],
 *     "labels": [{ "at": [90, 28], "text": "NH2" }],
 *     "arrows": [{ "from": [160, 90], "to": [250, 90], "above": "Br2 / AlBr3" }]
 *   }
 *
 * Point references are either a literal [x, y] or "r<ring>.<vertex>". Ring vertex 0 sits at the
 * angle `rot` (default -90, i.e. straight up) and the rest run clockwise every 360/n degrees, where
 * `n` is the ring size (default 6). A six-ring defaults to alternating double bonds, [0, 2, 4];
 * any other size defaults to none, so a plain cyclopentane needs no `double` key at all.
 */

const DEG = Math.PI / 180;
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Subscript the digits of a formula fragment so "NH2" reads as NH₂ without needing markup. */
const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉" };
export function formula(text) {
  // A digit directly after a letter is a count; anything else (locants like "1,3,5-") is left alone.
  return String(text).replace(/([A-Za-z\)\]])(\d+)/g, (_, pre, d) => pre + [...d].map((c) => SUB[c]).join(""));
}

function ringSides(ring) {
  return ring.n ?? 6;
}

function ringVertex(ring, i) {
  const r = ring.r ?? 34;
  const n = ringSides(ring);
  const a = ((ring.rot ?? -90) + (360 / n) * i) * DEG;
  return [ring.cx + r * Math.cos(a), ring.cy + r * Math.sin(a)];
}

function resolve(ref, rings) {
  if (Array.isArray(ref)) return ref;
  const m = /^r(\d+)\.(\d+)$/.exec(String(ref));
  if (!m) throw new Error(`chem-svg: cannot resolve point "${ref}"`);
  const ring = rings[Number(m[1])];
  if (!ring) throw new Error(`chem-svg: no ring ${m[1]}`);
  return ringVertex(ring, Number(m[2]) % ringSides(ring));
}

const key = (p) => `${Math.round(p[0])},${Math.round(p[1])}`;
const n2 = (v) => Math.round(v * 100) / 100;

/** Shrink a segment at each end so it stops short of an atom label sitting there. */
function trimmed(a, b, ta, tb) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  return [[a[0] + ux * ta, a[1] + uy * ta], [b[0] - ux * tb, b[1] - uy * tb]];
}

/** A stereobond: a solid wedge widening toward `b`, or a hashed wedge drawn as rungs. */
function wedge(a, b, hashed) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  const half = 3.4;
  if (!hashed) {
    const p1 = [b[0] + nx * half, b[1] + ny * half];
    const p2 = [b[0] - nx * half, b[1] - ny * half];
    return `<path d="M ${n2(a[0])} ${n2(a[1])} L ${n2(p1[0])} ${n2(p1[1])} L ${n2(p2[0])} ${n2(p2[1])} Z" fill="currentColor" stroke="none"/>`;
  }
  const rungs = Math.max(3, Math.round(len / 5));
  let out = "";
  for (let i = 1; i <= rungs; i++) {
    const t = i / rungs;
    const w = half * t;
    const cx = a[0] + dx * t, cy = a[1] + dy * t;
    out += line([cx + nx * w, cy + ny * w], [cx - nx * w, cy - ny * w]);
  }
  return out;
}

function line(a, b) {
  return `<line x1="${n2(a[0])}" y1="${n2(a[1])}" x2="${n2(b[0])}" y2="${n2(b[1])}"/>`;
}

/** Second stroke of a double bond: parallel, inset toward `toward` when given (ring interiors). */
function parallel(a, b, toward, gap) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len, ny = dx / len;
  if (toward) {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    if ((toward[0] - mx) * nx + (toward[1] - my) * ny < 0) { nx = -nx; ny = -ny; }
  }
  const shrink = toward ? 0.18 : 0;
  const a2 = [a[0] + dx * shrink + nx * gap, a[1] + dy * shrink + ny * gap];
  const b2 = [b[0] - dx * shrink + nx * gap, b[1] - dy * shrink + ny * gap];
  return line(a2, b2);
}

/** One <text> element, with the formula shorthand applied. */
function txt(x, y, t, anchor = "middle", size = 13, italic = false) {
  return (
    `<text x="${n2(x)}" y="${n2(y)}" text-anchor="${anchor}" dominant-baseline="middle"` +
    ` font-size="${size}"${italic ? ' font-style="italic"' : ""} fill="currentColor" stroke="none">` +
    `${esc(formula(t))}</text>`
  );
}

/** The <svg> wrapper every renderer in this module shares. */
function wrap(spec, body, w, h) {
  const title = spec.title ? `<title>${esc(spec.title)}</title>` : "";
  const aria = spec.title ? ` role="img" aria-label="${esc(spec.title)}"` : "";
  return (
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"${aria}` +
    ` fill="none" stroke="currentColor" stroke-width="${spec.strokeWidth ?? 1.5}" stroke-linecap="round">` +
    `${title}${body.join("")}</svg>`
  );
}

/**
 * A Fischer projection: a vertical backbone with a horizontal cross at every stereocentre.
 *
 *   { "kind": "fischer", "top": "CHO", "bottom": "CH2OH",
 *     "rows": [["HO", "H"], ["H", "OH"]], "caption": "D-threose" }
 */
function renderFischer(spec) {
  const rows = spec.rows ?? [];
  const arm = spec.arm ?? 36;
  const gap = spec.gap ?? 34;
  const labelRoom = spec.labelRoom ?? 34;
  const cx = arm + labelRoom;
  const firstY = 36;
  const lastY = firstY + Math.max(rows.length - 1, 0) * gap;
  const topY = firstY - 24;
  const botY = lastY + 26;

  const out = [line([cx, topY + 9], [cx, botY - 9])];
  rows.forEach((r, i) => {
    const y = firstY + i * gap;
    out.push(line([cx - arm, y], [cx + arm, y]));
    out.push(txt(cx - arm - 5, y, r[0] ?? "", "end"));
    out.push(txt(cx + arm + 5, y, r[1] ?? "", "start"));
  });
  out.push(txt(cx, topY, spec.top ?? "", "middle"));
  out.push(txt(cx, botY, spec.bottom ?? "", "middle"));

  let h = botY + 16;
  if (spec.caption) { out.push(txt(cx, h + 2, spec.caption, "middle", 12, true)); h += 18; }
  return wrap(spec, out, spec.w ?? cx * 2, spec.h ?? h);
}

/* A Haworth pyranose ring, as the standard flattened hexagon with the ring oxygen at the back
 * right and C1 at the right-hand corner. Offsets are from the ring's own top-left anchor. */
const HAWORTH = { C4: [0, 22], C5: [26, 0], O: [86, 0], C1: [112, 22], C2: [86, 44], C3: [26, 44] };
const haworthAt = (ring, name) => [ring.x + HAWORTH[name][0], ring.y + HAWORTH[name][1]];

/**
 * One or more Haworth rings, optionally joined by a glycosidic oxygen bridge.
 *
 *   { "kind": "haworth",
 *     "rings": [{ "x": 20, "y": 48, "caption": "α-D-glucose",
 *                 "up": { "C1": "OH", "C5": "CH2OH" }, "down": { "C2": "OH" } }],
 *     "links": [{ "from": "r0.C1", "to": "r1.C4", "label": "O" }] }
 */
function renderHaworth(spec) {
  const rings = spec.rings ?? [];
  const stub = spec.stub ?? 17;
  const out = [];

  for (const ring of rings) {
    const p = (n) => haworthAt(ring, n);
    // Ring oxygen carries a label, so the two bonds meeting it stop short of the letter.
    out.push(line(...trimmed(p("C4"), p("C5"), 0, 0)));
    out.push(line(...trimmed(p("C5"), p("O"), 0, 9)));
    out.push(line(...trimmed(p("O"), p("C1"), 9, 0)));
    // The three front bonds of a Haworth ring are drawn heavier to carry the perspective.
    for (const [a, b] of [["C1", "C2"], ["C2", "C3"], ["C3", "C4"]])
      out.push(line(p(a), p(b)).replace("<line", '<line stroke-width="3"'));
    out.push(txt(...p("O"), ring.o ?? "O"));

    for (const [name, text] of Object.entries(ring.up ?? {})) {
      const [x, y] = p(name);
      out.push(line([x, y], [x, y - stub]));
      out.push(txt(x, y - stub - 9, text));
    }
    for (const [name, text] of Object.entries(ring.down ?? {})) {
      const [x, y] = p(name);
      out.push(line([x, y], [x, y + stub]));
      out.push(txt(x, y + stub + 9, text));
    }
    if (ring.caption) out.push(txt(ring.x + 56, ring.y + 44 + stub + 32, ring.caption, "middle", 12, true));
  }

  const point = (ref) => {
    if (Array.isArray(ref)) return ref;
    const m = /^r(\d+)\.(\w+)$/.exec(String(ref));
    if (!m || !rings[Number(m[1])] || !HAWORTH[m[2]]) throw new Error(`chem-svg: bad haworth ref "${ref}"`);
    return haworthAt(rings[Number(m[1])], m[2]);
  };
  for (const link of spec.links ?? []) {
    const a = point(link.from), b = point(link.to);
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    out.push(line(...trimmed(a, mid, 0, 9)));
    out.push(line(...trimmed(mid, b, 9, 0)));
    out.push(txt(mid[0], mid[1], link.label ?? "O"));
  }
  for (const t of spec.texts ?? []) out.push(txt(t.x, t.y, t.text, t.anchor ?? "middle", t.size ?? 13, !!t.italic));

  return wrap(spec, out, spec.w, spec.h);
}

export function renderSpec(spec) {
  if (spec.kind === "fischer") return renderFischer(spec);
  if (spec.kind === "haworth") return renderHaworth(spec);
  const rings = spec.rings ?? [];
  const labels = spec.labels ?? [];
  const gap = spec.bondGap ?? 3.2;

  // How far every bond must stay clear of each labelled atom.
  const clear = new Map();
  for (const l of labels) {
    if (!l.at) continue;
    const p = resolve(l.at, rings);
    const r = l.clear ?? (l.clear === 0 ? 0 : 6 + 3.1 * String(formula(l.text)).length);
    clear.set(key(p), Math.min(r, 20));
  }
  const clearAt = (p) => clear.get(key(p)) ?? 0;

  const out = [];

  for (const ring of rings) {
    const sides = ringSides(ring);
    const dbl = new Set(ring.double ?? (sides === 6 ? [0, 2, 4] : []));
    const centre = [ring.cx, ring.cy];
    for (let i = 0; i < sides; i++) {
      const a = ringVertex(ring, i), b = ringVertex(ring, i + 1);
      const [p, q] = trimmed(a, b, clearAt(a), clearAt(b));
      out.push(line(p, q));
      if (dbl.has(i)) out.push(parallel(p, q, centre, gap));
    }
  }

  for (const bd of spec.bonds ?? []) {
    const a = resolve(bd.a, rings), b = resolve(bd.b, rings);
    const [p, q] = trimmed(a, b, bd.trimA ?? clearAt(a), bd.trimB ?? clearAt(b));
    const order = bd.order ?? 1;
    if (bd.wedge || bd.hash) out.push(wedge(p, q, !!bd.hash));
    else if (order === 1) out.push(line(p, q));
    else if (order === 2) { out.push(parallel(p, q, null, gap / 2)); out.push(parallel(q, p, null, gap / 2)); }
    else { out.push(line(p, q)); out.push(parallel(p, q, null, gap)); out.push(parallel(q, p, null, gap)); }
  }

  for (const l of labels) {
    const p = l.at ? resolve(l.at, rings) : [l.x, l.y];
    const anchor = l.anchor ?? "middle";
    const size = l.size ?? 13;
    const style = l.italic ? ' font-style="italic"' : "";
    out.push(
      `<text x="${n2(p[0] + (l.dx ?? 0))}" y="${n2(p[1] + (l.dy ?? 0))}" text-anchor="${anchor}"` +
      ` dominant-baseline="middle" font-size="${size}"${style} fill="currentColor" stroke="none">${esc(formula(l.text))}</text>`
    );
  }

  /* Reaction arrows, with optional reagents above and conditions below. The arrow may point in any
   * direction: the head follows the line, and the two text stacks are laid out along the normal, so
   * a downward arrow puts its "above" text to the right of the shaft rather than on top of it. */
  for (const ar of spec.arrows ?? []) {
    const [x1, y1] = ar.from, [x2, y2] = ar.to;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;                     // left-hand normal: (0,1) for a left-to-right arrow
    out.push(line([x1, y1], [x2 - ux * 6, y2 - uy * 6]));
    const back = [x2 - ux * 7, y2 - uy * 7];
    out.push(
      `<path d="M ${n2(x2)} ${n2(y2)} L ${n2(back[0] + nx * 3.2)} ${n2(back[1] + ny * 3.2)}` +
      ` L ${n2(back[0] - nx * 3.2)} ${n2(back[1] - ny * 3.2)} Z" fill="currentColor" stroke="none"/>`
    );
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const stack = (text, off) =>
      `<text x="${n2(mx + nx * off)}" y="${n2(my + ny * off)}" text-anchor="middle" dominant-baseline="middle"` +
      ` font-size="11" fill="currentColor" stroke="none">${esc(formula(text))}</text>`;
    const above = [].concat(ar.above ?? []);
    const below = [].concat(ar.below ?? []);
    above.forEach((t, i) => out.push(stack(t, -10 - (above.length - 1 - i) * 12)));
    below.forEach((t, i) => out.push(stack(t, 12 + i * 12)));
  }

  const title = spec.title ? `<title>${esc(spec.title)}</title>` : "";
  const aria = spec.title ? ` role="img" aria-label="${esc(spec.title)}"` : "";
  return (
    `<svg viewBox="0 0 ${spec.w} ${spec.h}" xmlns="http://www.w3.org/2000/svg"${aria}` +
    ` fill="none" stroke="currentColor" stroke-width="${spec.strokeWidth ?? 1.5}" stroke-linecap="round">` +
    `${title}${out.join("")}</svg>`
  );
}
