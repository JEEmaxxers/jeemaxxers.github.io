/** Build-time math + markdown. Everything is rendered to HTML during the build: no client-side JS. */
import katex from "katex";
// mhchem gives KaTeX the \ce{} command, so chemical equations can be typed as chemistry
// rather than hand-spaced maths. It registers itself on the katex instance above.
import "katex/contrib/mhchem";
import { marked } from "marked";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function tex(src, display = false) {
  if (!src) return "";
  try {
    return katex.renderToString(src, { displayMode: display, throwOnError: false, strict: false, output: "html" });
  } catch {
    return `<code>${esc(src)}</code>`;
  }
}

/** Plain text that may contain $…$ (and \( … \)) inline math. Non-math parts are escaped. */
export function mathText(s) {
  if (!s) return "";
  const parts = String(s).split(/(\$[^$]+\$)/g);
  return parts
    .map((p) => (p.startsWith("$") && p.endsWith("$") && p.length > 2 ? tex(p.slice(1, -1), false) : esc(p)))
    .join("");
}

function label(block, name) {
  if (!name || /\brole=|<title>/i.test(block)) return block;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return block.replace(/^<svg\b/i, `<svg role="img" aria-label="${esc(name)}"`)
              .replace(/>/, `><title>${esc(name)}</title>`);
}

/** Markdown → HTML with $…$ / $$…$$ rendered and inline <svg> passed through.
 *  The hand-drawn chapter diagrams carry no accessible name of their own, so when a label is given
 *  each one is announced as an image with that name (the SVG equivalent of alt text). */
export function markdownToHtml(md, svgLabel = "") {
  const svg = [];
  let src = md.replace(/<svg[\s\S]*?<\/svg>/gi, (m) => `@@SVG${svg.push(label(m, svgLabel)) - 1}@@`);

  const math = [];
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => `@@MATH${math.push(tex(t.trim(), true)) - 1}@@`);
  src = src.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, t) => `@@MATH${math.push(tex(t.trim(), false)) - 1}@@`);

  let html = marked.parse(src, { async: false, gfm: true, breaks: false });
  html = html.replace(/@@MATH(\d+)@@/g, (_, i) => math[+i]);
  html = html.replace(/@@SVG(\d+)@@/g, (_, i) => svg[+i]);
  return html;
}

/** First sentence(s) of a concept body, as plain text, for meta descriptions. */
export function plainSummary(md, max = 155) {
  const text = md
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]*\$/g, " ")
    .replace(/[#*_`>|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}
