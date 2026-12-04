/** Inline SVG charts generated at build time. No chart library, no client JS, no image files. */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const BAR = "fill-sky-600/85 dark:fill-sky-400/85";
const BAR_ALT = "fill-slate-400/70 dark:fill-slate-500/70";

/** Horizontal bars: chapter share of questions. rows: [{name, value, label, outOfSyllabus}] */
export function barChart(rows, { title, unit = "%", width = 720 } = {}) {
  const rowH = 26, padTop = 8, padBottom = 22, labelW = 230, gap = 6;
  const h = padTop + rows.length * rowH + padBottom;
  const max = Math.max(...rows.map((r) => r.value), 0.0001);
  const plotW = width - labelW - 56;
  const bars = rows.map((r, i) => {
    const y = padTop + i * rowH;
    const w = Math.max(2, (r.value / max) * plotW);
    return `<text x="${labelW - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="currentColor">${esc(r.name)}</text>
      <rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="${rowH - gap - 4}" rx="3" class="${r.outOfSyllabus ? BAR_ALT : BAR}"/>
      <text x="${labelW + w + 6}" y="${y + 15}" font-size="11" fill="currentColor" opacity="0.75">${esc(r.label)}</text>`;
  }).join("\n");
  const alt = `Bar chart: ${title}. ` + rows.map((r) => `${r.name} ${r.label}`).join("; ") + ".";
  return `<svg viewBox="0 0 ${width} ${h}" class="w-full h-auto text-slate-700 dark:text-slate-300" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">
    <title>${esc(title)}</title>${bars}
    <line x1="${labelW}" y1="${padTop}" x2="${labelW}" y2="${h - padBottom}" stroke="currentColor" opacity="0.25"/>
    <text x="${labelW}" y="${h - 6}" font-size="11" fill="currentColor" opacity="0.6">0</text>
    <text x="${width - 4}" y="${h - 6}" font-size="11" text-anchor="end" fill="currentColor" opacity="0.6">share of questions (${unit})</text>
  </svg>`;
}

/** Multi-line trend: series [{name, points:[{x: year, y: share}]}] over the same years. */
export function trendChart(series, years, { title, width = 720, height = 260 } = {}) {
  const padL = 44, padR = 12, padT = 14, padB = 34;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const maxY = Math.max(0.02, ...series.flatMap((s) => s.points.map((p) => p.y)));
  const x = (i) => padL + (years.length === 1 ? plotW / 2 : (i / (years.length - 1)) * plotW);
  const y = (v) => padT + plotH - (v / maxY) * plotH;
  const colours = ["stroke-sky-600 dark:stroke-sky-400", "stroke-emerald-600 dark:stroke-emerald-400",
    "stroke-amber-600 dark:stroke-amber-400", "stroke-rose-600 dark:stroke-rose-400",
    "stroke-violet-600 dark:stroke-violet-400"];
  const dotFill = ["fill-sky-600 dark:fill-sky-400", "fill-emerald-600 dark:fill-emerald-400",
    "fill-amber-600 dark:fill-amber-400", "fill-rose-600 dark:fill-rose-400",
    "fill-violet-600 dark:fill-violet-400"];

  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + plotH - f * plotH;
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="currentColor" opacity="0.15"/>
      <text x="${padL - 6}" y="${gy + 4}" font-size="10" text-anchor="end" fill="currentColor" opacity="0.6">${(maxY * f * 100).toFixed(0)}%</text>`;
  }).join("");

  const xlabels = years.map((yr, i) =>
    `<text x="${x(i)}" y="${height - 12}" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.7">${esc(yr)}</text>`).join("");

  const lines = series.map((s, si) => {
    const pts = s.points.map((p, i) => `${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(" ");
    const dots = s.points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="3" class="${dotFill[si % 5]}"/>`).join("");
    return `<polyline points="${pts}" fill="none" stroke-width="2" class="${colours[si % 5]}"/>${dots}`;
  }).join("");

  const legend = series.map((s, si) =>
    `<span class="inline-flex items-center gap-1.5"><svg width="14" height="8" aria-hidden="true"><line x1="0" y1="4" x2="14" y2="4" stroke-width="2" class="${colours[si % 5]}"/></svg>${esc(s.name)}</span>`).join("");

  const alt = `Line chart: ${title}. ` + series.map((s) =>
    `${s.name}: ` + s.points.map((p, i) => `${years[i]} ${(p.y * 100).toFixed(1)}%`).join(", ")).join("; ") + ".";

  return `<figure class="not-prose">
    <svg viewBox="0 0 ${width} ${height}" class="w-full h-auto text-slate-700 dark:text-slate-300" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">
      <title>${esc(title)}</title>${grid}${xlabels}${lines}
    </svg>
    <figcaption class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">${legend}</figcaption>
  </figure>`;
}

/** Stacked bar: share of the paper by subject. parts: [{name, value}] */
export function stackedBar(parts, { title, width = 720 } = {}) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const h = 46, barH = 26;
  const fills = ["fill-sky-600/85 dark:fill-sky-400/85", "fill-emerald-600/85 dark:fill-emerald-400/85", "fill-amber-500/85 dark:fill-amber-400/85"];
  let x = 0;
  const segs = parts.map((p, i) => {
    const w = (p.value / total) * width;
    const seg = `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="${barH}" class="${fills[i % 3]}"/>
      <text x="${(x + w / 2).toFixed(1)}" y="${barH + 15}" font-size="11" text-anchor="middle" fill="currentColor">${esc(p.name)} ${((p.value / total) * 100).toFixed(0)}%</text>`;
    x += w;
    return seg;
  }).join("");
  const alt = `${title}: ` + parts.map((p) => `${p.name} ${((p.value / total) * 100).toFixed(0)} percent`).join(", ") + ".";
  return `<svg viewBox="0 0 ${width} ${h}" class="w-full h-auto text-slate-700 dark:text-slate-300" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(title)}</title>${segs}</svg>`;
}
