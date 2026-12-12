import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../desporto.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];

if (!html.includes('id="sport-live-hub"')) throw new Error("SPORT live hub is missing.");
for (const id of ["sport-news-list", "sport-events-list", "sport-standings-list", "sport-refresh"]) {
  if (!html.includes('id="' + id + '"')) throw new Error("Missing SPORT UI element: " + id);
}
if (!scripts.length) throw new Error("No SPORT JavaScript integration was found.");
for (const [, source] of scripts) new Function(source);

const mainStart = html.indexOf("<main>");
const footerStart = html.indexOf("<footer");
const staticHtml = html.slice(mainStart, footerStart > mainStart ? footerStart : undefined);
const staticArticles = (staticHtml.match(/<article\b/g) || []).length;
if (staticArticles < 1) throw new Error("Existing static SPORT articles were not preserved.");

console.log("SPORT HTML check passed. Inline scripts: " + scripts.length + "; preserved articles: " + staticArticles + ".");
