import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { outputFile, publicPath, toPublicUrl } from "../clean_urls.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const URL_MAP = JSON.parse(readFileSync(join(ROOT, "docs/url-map.json"), "utf8"));
const IDS = Object.keys(URL_MAP);
const SKIP_DIRS = /^(\.|node_modules$|tests$|docs$|student-dashboard$|dashboard-phase-3$|Webinar sales pages$)/;
const walk = dir => readdirSync(join(ROOT, dir)).flatMap(name => {
  if (SKIP_DIRS.test(name)) return [];
  const rel = dir ? `${dir}/${name}` : name;
  return statSync(join(ROOT, rel)).isDirectory() ? walk(rel) : name.endsWith(".html") ? [rel] : [];
});
const BUILT = walk("");

test("public URLs follow the agreed scheme", () => {
  const expected = {
    "index.html": "",
    "about.html": "about/",
    "programs/index.html": "programs/",
    "programs/ap-biology.html": "programs/ap-biology/",
    "programs/ap-biology-1-on-1.html": "programs/ap-biology/1-on-1/",
    "programs/ap-biology-cohort.html": "programs/ap-biology/cohort/",
    "programs/ap-biology-practice-course.html": "programs/ap-biology/on-demand-course/",
    "programs/ap-biology-summer-head-start.html": "programs/ap-biology/cohort/summer-head-start/",
    "programs/sat-1-on-1.html": "programs/sat-prep/1-on-1/",
    "programs/practice-courses.html": "programs/on-demand-courses/",
    "guides/sat-prep-guides.html": "guides/sat-prep-guides/",
    "404.html": "404.html"
  };
  for (const [id, url] of Object.entries(expected)) assert.equal(publicPath(id), url, id);
  for (const url of Object.values(URL_MAP)) {
    assert.doesNotMatch(url, /\.html$|practice-course/, `${url} must be a clean URL with the On-Demand name`);
    assert.doesNotMatch(url, /\/(ap-[\w-]+)\/\1-/, `${url} must not repeat the course name`);
  }
});

test("every page is built at its folder and no old .html page is left behind", () => {
  for (const id of IDS) {
    assert.ok(existsSync(join(ROOT, outputFile(id))), `${id} should be built at ${outputFile(id)}`);
    if (outputFile(id) !== id) assert.ok(!existsSync(join(ROOT, id)), `old file ${id} should be removed`);
  }
  const strays = BUILT.filter(f => !f.endsWith("/index.html") && f !== "index.html" && f !== "404.html");
  assert.deepEqual(strays, [], "only folder index.html pages (plus 404.html) should be built");
});

test("every link, image and script on every page points to a file that exists", () => {
  const broken = [];
  for (const file of BUILT) {
    const html = readFileSync(join(ROOT, file), "utf8");
    const dir = posix.dirname(file);
    const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(m => m[1])
      .concat([...html.matchAll(/\bsrcset="([^"]+)"/g)].flatMap(m => m[1].split(",").map(s => s.trim().split(/\s+/)[0])));
    for (const ref of refs) {
      // Skip external URLs and links that scripts assemble at runtime ("${...}" or "' + x + '").
      if (/^([a-z][a-z0-9+.-]*:|#|\/\/|data:)/i.test(ref) || ref.includes("${") || /' \+ /.test(ref)) continue;
      const path = ref.split(/[?#]/)[0];
      const target = path.startsWith("/") ? path.slice(1) : posix.normalize(posix.join(dir, path));
      const onDisk = target === "" || target === "." || path.endsWith("/") ? posix.join(target, "index.html") : target;
      if (!existsSync(join(ROOT, decodeURIComponent(onDisk)))) broken.push(`${file}: ${ref}`);
    }
  }
  assert.deepEqual(broken, [], "broken references");
});

test("links between pages never use the old .html file names", () => {
  for (const file of BUILT) {
    const html = readFileSync(join(ROOT, file), "utf8");
    const old = [...html.matchAll(/\b(?:href|src|action)="([^"]*\.html)(?:[?#][^"]*)?"/g)].map(m => m[1]).filter(h => !/^https?:/.test(h) && !h.endsWith("404.html"));
    assert.deepEqual(old, [], `${file} links to old .html addresses`);
  }
});

test("canonical tags, sitemap and structured data use the clean URLs", () => {
  for (const id of IDS.filter(id => id !== "404.html")) {
    const html = readFileSync(join(ROOT, outputFile(id)), "utf8");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    // refund-policy is a redirect to the Terms section, so its canonical points there.
    if (canonical && id !== "refund-policy.html") assert.equal(canonical, toPublicUrl(id), `${id} canonical`);
    assert.doesNotMatch(html, /https:\/\/masteryourcourses\.com\/[\w/-]+\.html/, `${id} must not reference old absolute .html URLs`);
  }
  const sitemap = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(locs.length > 50, "sitemap lists the live pages");
  for (const loc of locs) {
    assert.doesNotMatch(loc, /\.html$/, `${loc} must be clean`);
    assert.match(loc, /\/$/, `${loc} must end with a slash, like every internal link`);
    const path = loc.replace("https://masteryourcourses.com/", "");
    assert.ok(existsSync(join(ROOT, path, "index.html")), `${loc} must exist`);
  }
});

test("the 404 page uses root-absolute links because it is shown at any URL", () => {
  const html = readFileSync(join(ROOT, "404.html"), "utf8");
  const relative = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(m => m[1]).filter(h => !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(h));
  assert.deepEqual(relative, [], "404.html relative links");
});

test("pages opened straight from disk can still follow folder links", () => {
  for (const file of BUILT) {
    const html = readFileSync(join(ROOT, file), "utf8");
    assert.match(html, /<script id="local-preview-links">\s*if \(location\.protocol === "file:"\)/, `${file} needs the local preview link helper`);
  }
});
