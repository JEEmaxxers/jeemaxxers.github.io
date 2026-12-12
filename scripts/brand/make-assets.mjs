/**
 * Brand assets, drawn from the mark in BRAND.md: three rising rounded bars, the tallest amber.
 *
 * Everything here is generated from SVG written in this file — no stock art, no downloaded image,
 * nothing from the private platform. Run it only when the mark changes:
 *
 *     node scripts/brand/make-assets.mjs
 *
 * The outputs are committed to public/, so the site build itself needs none of this.
 */
import sharp from "sharp";
import { createHash } from "node:crypto";
import { writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

const INK = "#020618";
const INK_RAISED = "#0B1426";
const SKY = "#38BDF8";
const AMBER = "#FBBF24";
const TEXT = "#E2E8F0";
const MUTED = "#90A1B9";
const FONT = "Inter, 'Segoe UI', Arial, sans-serif";

/** The three bars, bottom-aligned inside a 32-unit box. */
const bars = (scale = 1, x = 0, y = 0) => `
  <g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="3"  y="18" width="6" height="11" rx="2.4" fill="${SKY}" opacity="0.72"/>
    <rect x="13" y="12" width="6" height="17" rx="2.4" fill="${SKY}"/>
    <rect x="23" y="4"  width="6" height="25" rx="2.4" fill="${AMBER}"/>
  </g>`;

/** The app icon: the mark on a rounded ink tile, with the bars inset so they breathe. */
const iconSvg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${INK}"/>
  <rect x="0.5" y="0.5" width="63" height="63" rx="13.5" fill="none" stroke="#1D293D"/>
  ${bars(1.5, 8, 8)}
</svg>`;

/** The favicon drops the tile: at 16 px a background would eat the bars. */
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <title>JEE MAXXERS</title>
  <rect x="2"  y="17" width="7" height="12" rx="2.6" fill="${SKY}" opacity="0.72"/>
  <rect x="12.5" y="11" width="7" height="18" rx="2.6" fill="${SKY}"/>
  <rect x="23" y="3"  width="7" height="26" rx="2.6" fill="${AMBER}"/>
</svg>`;

/** The social card. Type is set in the same geometric sans the site uses. */
const ogCard = (line1, line2, sub) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${INK}"/>
      <stop offset="1" stop-color="${INK_RAISED}"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#14203A" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.65"/>

  <!-- the mark, drawn large as the card's own graphic -->
  <g transform="translate(878 150) scale(8.2)">
    <rect x="3"  y="18" width="6" height="11" rx="2.4" fill="${SKY}" opacity="0.5"/>
    <rect x="13" y="12" width="6" height="17" rx="2.4" fill="${SKY}" opacity="0.8"/>
    <rect x="23" y="4"  width="6" height="25" rx="2.4" fill="${AMBER}"/>
  </g>

  ${bars(1.6, 86, 92)}
  <text x="152" y="138" font-family="${FONT}" font-size="34" font-weight="800" letter-spacing="2" fill="${TEXT}">JEE<tspan fill="${SKY}">MAXXERS</tspan></text>

  <text x="86" y="286" font-family="${FONT}" font-size="78" font-weight="800" letter-spacing="-2" fill="${TEXT}">${line1}</text>
  <text x="86" y="374" font-family="${FONT}" font-size="78" font-weight="800" letter-spacing="-2" fill="${TEXT}">${line2}</text>

  <text x="86" y="446" font-family="${FONT}" font-size="30" font-weight="500" fill="${MUTED}">${sub}</text>

  <rect x="86" y="498" width="232" height="52" rx="26" fill="none" stroke="${AMBER}" stroke-width="2"/>
  <text x="202" y="532" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" letter-spacing="1" fill="${AMBER}">100% FREE</text>
  <text x="346" y="532" font-family="${FONT}" font-size="24" font-weight="500" fill="${MUTED}">jeemaxxers.github.io</text>
</svg>`;

const png = (svg, size, out) =>
  sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toFile(join(PUBLIC, out));

writeFileSync(join(PUBLIC, "favicon.svg"), faviconSvg + "\n");

await png(iconSvg(512), 32, "favicon-32.png");
await png(iconSvg(512), 180, "apple-touch-icon.png");
await png(iconSvg(512), 192, "icon-192.png");
await png(iconSvg(512), 512, "icon-512.png");
/* One social card per zone rather than per page: 700 rendered cards would weigh more than the site
 * and say nothing a zone card does not. Each page picks the card for the zone it belongs to. */
const CARDS = [
  ["og.png", "Data-driven", "JEE prep.", "Solved past papers · formula sheets · weightage · free tests"],
  ["og-solved.png", "Past questions,", "solved in full.", "Typed out, worked step by step, grouped by problem pattern"],
  ["og-tests.png", "Sit the paper,", "not just read it.", "Free timed mock tests · real format · real marking"],
  ["og-formulas.png", "Every formula,", "with its fine print.", "What each symbol means and when the formula applies"],
  ["og-weightage.png", "What the papers", "actually ask.", "Chapter weightage counted question by question"],
];
for (const [file, l1, l2, sub] of CARDS)
  await sharp(Buffer.from(ogCard(l1, l2, sub))).png({ compressionLevel: 9 }).toFile(join(PUBLIC, file));

writeFileSync(join(PUBLIC, "site.webmanifest"), JSON.stringify({
  name: "JEE MAXXERS",
  short_name: "JEE MAXXERS",
  description: "Data-driven JEE prep: solved past papers, formula sheets, chapter weightage and free mock tests.",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: INK,
  theme_color: INK,
  lang: "en-IN",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
}, null, 2) + "\n");

/* Every published image is one of these files and nothing else. The audit allows an image only if
 * its hash is in this manifest, so a stray picture — a crop from the private platform, say — cannot
 * be dropped into public/ under one of these names and ride out to the site. */
const assets = ["favicon.svg", "favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
                ...CARDS.map(([f]) => f)];
const manifest = Object.fromEntries(assets.map((f) =>
  [f, createHash("sha256").update(readFileSync(join(PUBLIC, f))).digest("hex")]));
writeFileSync(join(PUBLIC, "brand-assets.sha256"),
  Object.entries(manifest).map(([f, h]) => `${h}  ${f}`).join("\n") + "\n");

console.log("brand assets written to public/:", assets.join(", "));
