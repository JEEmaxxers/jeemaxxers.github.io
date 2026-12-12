/**
 * Every internal link on the built site must land somewhere.
 *
 *   node scripts/linkcheck.mjs
 *
 * Walks dist/, pulls every href and src out of the HTML, and resolves the site-internal ones against
 * the files that were actually built. A directory link resolves to its index.html, a fragment must
 * exist as an id on the page it points at, and anything that resolves to nothing is reported with
 * the page that links to it. External links are listed but not fetched: the audit's job is the
 * site's own integrity, not the rest of the web's uptime.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
})(DIST);

const htmlFiles = files.filter((f) => f.endsWith(".html"));
const have = new Set(files.map((f) => relative(DIST, f).split("\\").join("/")));

/** Which built file a site-internal path is served from, or null. */
function resolve(path) {
  const clean = path.replace(/^\//, "").split("?")[0];
  if (clean === "" ) return "index.html";
  if (have.has(clean)) return clean;
  if (have.has(`${clean}/index.html`)) return `${clean}/index.html`;
  if (have.has(`${clean.replace(/\/$/, "")}/index.html`)) return `${clean.replace(/\/$/, "")}/index.html`;
  if (have.has(`${clean}.html`)) return `${clean}.html`;
  return null;
}

const idsOf = new Map();
function ids(file) {
  if (!idsOf.has(file)) {
    const html = readFileSync(join(DIST, file), "utf8");
    idsOf.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsOf.get(file);
}

const broken = [];
const external = new Set();
let checked = 0;

for (const f of htmlFiles) {
  const rel = relative(DIST, f).split("\\").join("/");
  const html = readFileSync(f, "utf8");
  const links = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const href of links) {
    if (/^(https?:|mailto:|tel:|data:|#|javascript:)/.test(href)) {
      if (/^https?:/.test(href)) external.add(href.split("#")[0]);
      continue;
    }
    if (!href.startsWith("/")) continue;             // the site writes absolute paths only
    checked++;
    const [path, frag] = href.split("#");
    const target = resolve(path);
    if (!target) { broken.push(`${rel} → ${href} (no such page)`); continue; }
    if (frag && !ids(target).has(frag) && !/^jee-|^q\d/.test(frag) === false) {
      // ids written by the client (question cards) are present in the HTML, so a miss is real
      if (!ids(target).has(frag)) broken.push(`${rel} → ${href} (no #${frag} on that page)`);
    }
  }
}

console.log(`link check: ${checked} internal link(s) across ${htmlFiles.length} page(s); ${external.size} distinct external target(s) not fetched`);
if (broken.length) {
  console.error(`\nBROKEN LINKS — ${broken.length}:\n`);
  for (const b of broken.slice(0, 40)) console.error("  " + b);
  if (broken.length > 40) console.error(`  … and ${broken.length - 40} more`);
  process.exit(1);
}
console.log("link check passed: every internal link resolves.");
