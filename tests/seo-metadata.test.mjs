import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "./clean-url-fs.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const attr = (html, re) => html.match(re)?.[1] ?? "";
const decode = s => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');

const LIVE_PAGES = [
  "index.html",
  "about.html",
  "programs/index.html",
  "programs/ap-biology.html",
  "programs/ap-biology-cohort.html",
  "programs/ap-biology-1-on-1.html",
  "programs/ap-biology-summer-head-start.html",
  "programs/ap-biology-september-yearlong.html",
  "programs/ap-biology-january-cohort.html",
  "programs/ap-biology-spring-crash-course.html",
  "results.html",
  "contact.html",
  "careers.html",
  "faq.html",
  "login.html",
  "signup.html"
];
const INDEXABLE = LIVE_PAGES.filter(p => !/login|signup/.test(p));

test("keeps titles and descriptions within search-result display limits on live pages", () => {
  for (const page of LIVE_PAGES) {
    const html = read(page);
    const title = decode(attr(html, /<title>([^<]+)<\/title>/));
    const desc = decode(attr(html, /<meta name="description" content="([^"]+)"/));
    assert.ok(title.length > 10 && title.length <= 70, `${page} title is ${title.length} chars`);
    assert.ok(desc.length >= 70 && desc.length <= 160, `${page} description is ${desc.length} chars`);
  }
});

test("uses the 1200x630 social card with full Open Graph and X image metadata", () => {
  assert.ok(existsSync(new URL("assets/og/social-card.jpg", root)), "social card image is missing");
  for (const page of LIVE_PAGES) {
    const html = read(page);
    assert.match(html, /<meta property="og:image" content="https:\/\/masteryourcourses\.com\/assets\/og\/social-card\.jpg"/, `${page} og:image`);
    assert.match(html, /<meta property="og:image:width" content="1200"/, `${page} og:image:width`);
    assert.match(html, /<meta property="og:image:height" content="630"/, `${page} og:image:height`);
    assert.match(html, /<meta property="og:image:alt" content="[^"]+"/, `${page} og:image:alt`);
    assert.match(html, /<meta name="twitter:image:alt" content="[^"]+"/, `${page} twitter:image:alt`);
  }
});

test("ships theme-color and an apple-touch-icon on live pages", () => {
  assert.ok(existsSync(new URL("apple-touch-icon.png", root)), "apple-touch-icon.png is missing");
  for (const page of LIVE_PAGES) {
    const html = read(page);
    assert.match(html, /<link rel="apple-touch-icon" href="[^"]*apple-touch-icon\.png"/, `${page} apple-touch-icon`);
    assert.match(html, /<meta name="theme-color" content="#[0-9a-f]{6}" media="\(prefers-color-scheme: light\)"/, `${page} theme-color`);
  }
});

test("describes the organization with a raster logo on every indexable live page", () => {
  assert.ok(existsSync(new URL("logo/logo-512.png", root)), "raster logo is missing");
  for (const page of INDEXABLE) {
    const html = read(page);
    const ld = JSON.parse(attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/));
    const nodes = ld["@graph"] ?? [ld];
    const org = nodes.find(n => [].concat(n["@type"]).includes("EducationalOrganization"));
    assert.ok(org, `${page} JSON-LD must include the organization node`);
    assert.match(org.logo.url, /logo-512\.png$/, `${page} organization logo must be a PNG`);
    assert.doesNotMatch(JSON.stringify(nodes.filter(n => n["@type"] !== "Person")), /mentors\/zoey\.png/, `${page} must not use a mentor portrait as the site image`);
    for (const node of nodes) if (typeof node.name === "string") assert.doesNotMatch(node.name, /Master Your Courses.*Master Your Courses/, `${page} duplicated brand in ${node["@type"]} name`);
  }
});
