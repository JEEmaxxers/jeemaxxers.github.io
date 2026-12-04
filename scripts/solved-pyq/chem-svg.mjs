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
 * angle `rot` (default -90, i.e. straight up) and the rest run clockwise every 60 degrees.
 */

const DEG = Math.PI / 180;
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Subscript the digits of a formula fragment so "NH2" reads as NH₂ without needing markup. */
const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉" };
export function formula(text) {
  // A digit directly after a letter is a count; anything else (locants like "1,3,5-") is left alone.
  return String(text).replace(/([A-Za-z\)\]])(\d+)/g, (_, pre, d) => pre + [...d].map((c) => SUB[c]).join(""));
}

function ringVertex(ring, i) {
  const r = ring.r ?? 34;
  const a = ((ring.rot ?? -90) + 60 * i) * DEG;
  return [ring.cx + r * Math.cos(a), ring.cy + r * Math.sin(a)];
}

function resolve(ref, rings) {
  if (Array.isArray(ref)) return ref;
  const m = /^r(\d+)\.(\d+)$/.exec(String(ref));
  if (!m) throw new Error(`chem-svg: cannot resolve point "${ref}"`);
  const ring = rings[Number(m[1])];
  if (!ring) throw new Error(`chem-svg: no ring ${m[1]}`);
  return ringVertex(ring, Number(m[2]) % 6);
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

export function renderSpec(spec) {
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
    const dbl = new Set(ring.double ?? [0, 2, 4]);
    const centre = [ring.cx, ring.cy];
    for (let i = 0; i < 6; i++) {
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
    if (order === 1) out.push(line(p, q));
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

  // Reaction arrows, with optional reagents above and conditions below.
  for (const ar of spec.arrows ?? []) {
    const [x1, y1] = ar.from, [x2, y2] = ar.to;
    out.push(`<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2 - 6)}" y2="${n2(y2)}"/>`);
    out.push(`<path d="M ${n2(x2)} ${n2(y2)} L ${n2(x2 - 7)} ${n2(y2 - 3.2)} L ${n2(x2 - 7)} ${n2(y2 + 3.2)} Z" fill="currentColor" stroke="none"/>`);
    const mid = (x1 + x2) / 2;
    const stack = (text, dy, i, n) =>
      `<text x="${n2(mid)}" y="${n2(y1 + dy + i * 12)}" text-anchor="middle" dominant-baseline="middle"` +
      ` font-size="11" fill="currentColor" stroke="none">${esc(formula(text))}</text>`;
    const above = [].concat(ar.above ?? []);
    const below = [].concat(ar.below ?? []);
    above.forEach((t, i) => out.push(stack(t, -10 - (above.length - 1) * 12, i, above.length)));
    below.forEach((t, i) => out.push(stack(t, 12, i, below.length)));
  }

  const title = spec.title ? `<title>${esc(spec.title)}</title>` : "";
  const aria = spec.title ? ` role="img" aria-label="${esc(spec.title)}"` : "";
  return (
    `<svg viewBox="0 0 ${spec.w} ${spec.h}" xmlns="http://www.w3.org/2000/svg"${aria}` +
    ` fill="none" stroke="currentColor" stroke-width="${spec.strokeWidth ?? 1.5}" stroke-linecap="round">` +
    `${title}${out.join("")}</svg>`
  );
}
