import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const readme = readFileSync("README.md", "utf8");

assert.match(html, /<!doctype\s+html/i, "index.html must declare HTML5");
assert.match(html, /<title\b[^>]*>.*?<\/title>/is, "A page title must exist");
assert.match(html, /<body\b/i, "The document body must exist");
assert.match(html, /<\/html>\s*$/i, "The HTML document must close correctly");
assert.match(html, /<script\b/i, "The application must include JavaScript");

let inlineScripts = 0;
for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
  if (/\bsrc\s*=/i.test(match[1])) continue;
  const source = match[2].trim();
  if (!source) continue;
  new Script(source, { filename: `index.html:inline-script-${++inlineScripts}` });
}
assert.ok(inlineScripts > 0, "At least one non-empty inline script must be syntax-checked");

assert.match(readme, /assets\/imagekit-banner\.svg/, "README banner reference must exist");
assert.match(readme, /https:\/\/mhsupto7860\.github\.io\/ImageKit-BY-SupTo\//, "Live demo link must exist");

console.log(`Repository smoke checks passed. Checked ${inlineScripts} inline JavaScript block(s).`);
