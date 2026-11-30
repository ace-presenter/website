// The website's Presenter manual, from the app's own Help (one source:
// operator, 2026-11-09 — "the website reads it", the old manual retires).
//
//   node scripts/help-to-manual.mjs <path to the Mac repo's Help/en folder>
//   node scripts/build-manual.mjs && node scripts/build-manual-pdf.mjs presenter
//
// Writes content/manual/: README.md (overview) and one chapter per group in
// the app's _toc.json, in the app's order. Each Help page becomes a section
// with an anchor (#help-<id>), so the app's links between pages still work.
// "::: mac" / "::: windows" blocks become labelled notes. Front matter
// (keywords, related) is dropped; the summary leads the section.
import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const help = process.argv[2];
if (!help || !existsSync(resolve(help, "_toc.json"))) {
  console.error("usage: node scripts/help-to-manual.mjs <Mac repo>/mac/Sources/ACEApp/Resources/Help/en");
  process.exit(1);
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "content/manual");
const toc = JSON.parse(readFileSync(resolve(help, "_toc.json"), "utf8"));

function readPage(id) {
  const raw = readFileSync(resolve(help, id + ".md"), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const front = {};
  if (m) for (const line of m[1].split("\n")) {
    const k = line.match(/^(\w+):\s*(.*)$/);
    if (k) front[k[1]] = k[2].trim();
  }
  return { id, title: front.title || id, summary: front.summary || "", body: m ? m[2] : raw };
}

// "::: mac" … ":::" → a quoted note headed "On a Mac" / "On Windows".
function platformBlocks(body) {
  const lines = body.split("\n");
  const res = [];
  let plat = null;
  for (const line of lines) {
    const open = line.match(/^:::\s*(mac|windows)\s*$/i);
    if (open) {
      plat = open[1].toLowerCase();
      if (res.length && res[res.length - 1].trim() !== "") res.push("");
      res.push(`> **${plat === "mac" ? "On a Mac" : "On Windows"}**`, ">");
      continue;
    }
    if (plat && /^:::\s*$/.test(line)) { plat = null; res.push(""); continue; }
    res.push(plat ? (line.trim() === "" ? ">" : "> " + line) : line);
  }
  return res.join("\n");
}

function section(p) {
  let body = platformBlocks(p.body)
    .replace(/\]\(help:([a-z0-9-]+)(#[^)]*)?\)/g, (_m, id) => `](#help-${id})`)
    .replace(/^(#{2,5}) /gm, (_m, h) => "#" + h + " "); // the page title is ##, its headings move down one
  return [
    `<a id="help-${p.id}"></a>`,
    "",
    `## ${p.title}`,
    "",
    p.summary ? `*${p.summary}*\n` : "",
    body.trim(),
    "",
  ].join("\n");
}

const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Out with the old chapters (README is rewritten below).
for (const f of readdirSync(out)) if (f.endsWith(".md")) rmSync(resolve(out, f));

const seen = new Set();
toc.groups.forEach((g, i) => {
  const pages = g.pages.map(readPage);
  pages.forEach((p) => seen.add(p.id));
  const fn = `${String(i + 1).padStart(2, "0")}-${slug(g.title)}.md`;
  writeFileSync(resolve(out, fn), `# ${g.title}\n\n` + pages.map(section).join("\n---\n\n"));
});

const missing = readdirSync(help).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).filter((id) => !seen.has(id));
if (missing.length) console.warn("Help pages not in _toc.json (left out):", missing.join(", "));

const list = toc.groups.map((g, i) => `- **${g.title}:** ${g.pages.map((id) => `[${readPage(id).title}](#help-${id})`).join(" · ")}`).join("\n");
writeFileSync(resolve(out, "README.md"), `# ACE Presenter User Manual

This is the same text as the Help built into ACE Presenter 3.0, on Mac and on Windows. In the app,
open it from the **Help** menu (⌘? on a Mac, F1 on Windows), or press a **?** button next to a setting
to go straight to its page. The app's Help works offline and in all 21 of ACE's languages.

Where a step differs between the two apps, the page says so in a note headed **On a Mac** or
**On Windows**. Everything else is the same on both.

## What's in it

${list}
`);
console.log(`content/manual: README + ${toc.groups.length} chapters, ${seen.size} pages`);
