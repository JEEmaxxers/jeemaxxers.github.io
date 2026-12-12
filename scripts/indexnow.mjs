/**
 * Tell IndexNow — and through it Bing, Yandex, Seznam and Naver — which pages changed.
 *
 *   node scripts/indexnow.mjs            # every URL in the built sitemap
 *   node scripts/indexnow.mjs /a/ /b/    # only these paths
 *
 * IndexNow is a push: instead of waiting to be crawled, the site says "these URLs changed".
 * Ownership is proved by a key file served from the site root — public/${KEY}.txt holds the key
 * and nothing else. Google does not take part (it has Search Console instead); this covers the
 * engines that do. Nothing here submits automatically: run it after a deploy that added pages.
 */
import { readFileSync, readdirSync } from "node:fs";

const HOST = "jeemaxxers.github.io";
const KEY = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace(/\.txt$/, "");
if (!KEY) { console.error("No IndexNow key file in public/. Create one: public/<32 hex chars>.txt containing that key."); process.exit(1); }

let urls = process.argv.slice(2).map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`);
if (!urls.length) {
  const xml = readFileSync("dist/sitemap-0.xml", "utf8");
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) { console.error("Nothing to submit. Build the site first."); process.exit(1); }

// The endpoint takes up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
  const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) };
  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(`submitted ${body.urlList.length} URL(s) → ${res.status} ${res.statusText}`);
  if (res.status >= 400) { console.error(await res.text()); process.exit(1); }
}
