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


const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML element IDs must be unique");
const idSet = new Set(ids);
const labels = [...html.matchAll(/<label\b([^>]*)>/gi)];
assert.ok(labels.length > 0, "Form labels must exist");
for (const label of labels) {
  const target = label[1].match(/\bfor=["']([^"']+)["']/i);
  assert.ok(target, "Every form label must be associated with a control");
  assert.ok(idSet.has(target[1]), "Label target #" + target[1] + " must exist");
}
assert.ok(html.includes("MAX_CANVAS_PIXELS=24000000"), "Per-image canvas output guard must remain enabled");
assert.ok(html.includes("Only the first 20 supported images are processed"), "Batch selection must explain skipped files");
assert.ok(html.includes("new Set(batchOutputs.map(x=>x.name.toLowerCase()))"), "Batch exports must create unique filenames");
assert.ok(html.includes('body[data-theme="light"]'), "Complete light theme styles must exist");
assert.ok(html.includes("localStorage.setItem('imagekit-theme'"), "Theme preference must be saved when possible");
assert.ok(html.includes('id="cropBox" tabindex="0" role="region"'), "Crop frame must be keyboard reachable");
assert.ok(html.includes('id="batchStatus" aria-live="polite"'), "Batch status must be announced to assistive technology");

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
