import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { Script } from "node:vm";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const readme = readFileSync("README.md", "utf8");
const workflow = readFileSync(".github/workflows/quality-check.yml", "utf8");
const dependabot = readFileSync(".github/dependabot.yml", "utf8");
const bugForm = readFileSync(".github/ISSUE_TEMPLATE/bug_report.yml", "utf8");
const featureForm = readFileSync(".github/ISSUE_TEMPLATE/feature_request.yml", "utf8");
const questionForm = readFileSync(".github/ISSUE_TEMPLATE/question.yml", "utf8");
const issueConfig = readFileSync(".github/ISSUE_TEMPLATE/config.yml", "utf8");
const codeOfConduct = readFileSync("CODE_OF_CONDUCT.md", "utf8");
const securityPolicy = readFileSync("SECURITY.md", "utf8");

assert.match(html, /<!doctype\s+html/i, "index.html must declare HTML5");
assert.match(html, /<title\b[^>]*>.*?<\/title>/is, "A page title must exist");
assert.match(html, /<body\b/i, "The document body must exist");
assert.match(html, /<\/html>\s*$/i, "The HTML document must close correctly");
assert.match(html, /<script\b/i, "The application must include JavaScript");
assert.ok(html.includes('name="description"'), "A search description must exist");
assert.ok(html.includes('property="og:title"'), "Open Graph title metadata must exist");
assert.ok(html.includes('property="og:description"'), "Open Graph description metadata must exist");
assert.ok(html.includes(":focus-visible"), "Keyboard focus visibility styles must exist");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.ok(ids.length > 0, "HTML element IDs must exist");
assert.equal(new Set(ids).size, ids.length, "HTML element IDs must be unique");

const idSet = new Set(ids);
const labels = [...html.matchAll(/<label\b([^>]*)>/gi)];
assert.ok(labels.length > 0, "Form labels must exist");
for (const label of labels) {
  const target = label[1].match(/\bfor=["']([^"']+)["']/i);
  assert.ok(target, "Every form label must be associated with a control");
  assert.ok(idSet.has(target[1]), "Label target #" + target[1] + " must exist");
}

const requiredApplicationFeatures = [
  "MAX_CANVAS_PIXELS=24000000",
  "Only the first 20 supported images are processed",
  "new Set(batchOutputs.map(x=>x.name.toLowerCase()))",
  'body[data-theme="light"]',
  "localStorage.setItem('imagekit-theme'",
  'id="cropBox" tabindex="0" role="region"',
  'id="batchStatus" aria-live="polite"',
];
for (const feature of requiredApplicationFeatures) {
  assert.ok(html.includes(feature), "Required application safeguard is missing: " + feature);
}

const requiredRepositoryFiles = [
  "ACCESSIBILITY.md",
  "CHANGELOG.md",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "SUPPORT.md",
  ".editorconfig",
  ".gitattributes",
  ".github/ISSUE_TEMPLATE/question.yml",
  "docs/ARCHITECTURE.md",
  "docs/PRIVACY.md",
  "docs/QUALITY_ASSURANCE.md",
];
for (const path of requiredRepositoryFiles) {
  readFileSync(path, "utf8");
}

assert.ok(workflow.includes("actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1"), "Checkout action must use the reviewed immutable release SHA");
assert.ok(workflow.includes("actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0"), "Setup Node action must use the reviewed immutable release SHA");
assert.match(workflow, /permissions:\s+contents:\s+read/, "Workflow permissions must be read-only");
assert.ok(dependabot.includes("package-ecosystem: github-actions"), "Dependabot must monitor GitHub Actions");

assert.ok(bugForm.includes('labels: ["bug"]'), "Bug report form must use an existing repository label");
assert.ok(featureForm.includes('labels: ["enhancement"]'), "Feature request form must use an existing repository label");
assert.ok(questionForm.includes('labels: ["question"]'), "Question form must use an existing repository label");
for (const form of [bugForm, featureForm, questionForm]) {
  assert.match(form, /^name:\s*.+$/m, "Every issue form must define a name");
  assert.match(form, /^description:\s*.+$/m, "Every issue form must define a description");
  assert.doesNotMatch(form, /needs-triage/, "Issue forms must not refer to unavailable labels");
}
assert.ok(issueConfig.includes("question.yml"), "Issue configuration must link the support form");
assert.ok(codeOfConduct.includes("Contributor Covenant, version 3.0"), "A community code of conduct must be present");
assert.ok(securityPolicy.includes("private vulnerability reporting"), "Security policy must document private reporting");

let inlineScripts = 0;
for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
  if (/\bsrc\s*=/i.test(match[1])) continue;
  const source = match[2].trim();
  if (!source) continue;
  inlineScripts += 1;
  new Script(source, { filename: "index.html:inline-script-" + inlineScripts });
}
assert.ok(inlineScripts > 0, "At least one non-empty inline script must be syntax-checked");

assert.ok(readme.includes("assets/imagekit-banner.svg"), "README banner reference must exist");
assert.ok(readme.includes("https://mhsupto7860.github.io/ImageKit-BY-SupTo/"), "Live demo link must exist");
assert.ok(readme.includes("docs/ARCHITECTURE.md"), "README must link to the architecture guide");
assert.ok(readme.includes("docs/PRIVACY.md"), "README must link to the privacy guide");
assert.ok(readme.includes("ACCESSIBILITY.md"), "README must link to the accessibility guide");

const markdownFiles = [
  "README.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "SUPPORT.md",
  "ACCESSIBILITY.md",
  "CHANGELOG.md",
  "CODE_OF_CONDUCT.md",
  "docs/ARCHITECTURE.md",
  "docs/PRIVACY.md",
  "docs/QUALITY_ASSURANCE.md",
];
for (const markdownPath of markdownFiles) {
  const source = readFileSync(markdownPath, "utf8");
  for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = match[1].trim().split("#")[0];
    if (!target || /^(https?:|mailto:|tel:)/i.test(target)) continue;
    const destination = resolve(dirname(markdownPath), target);
    assert.ok(existsSync(destination), "Broken local Markdown link in " + markdownPath + ": " + target);
  }
}

console.log("Repository smoke checks passed. Checked " + inlineScripts + " inline JavaScript block(s), project files, and local documentation links.");
