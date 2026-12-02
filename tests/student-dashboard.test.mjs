import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { OUTPUTS, TOKENS, contrast } from "../student-dashboard/design-tokens/build-tokens.mjs";
import { DASHBOARD_PAGES } from "../student-dashboard/phase-1/build.mjs";
import { PALETTE } from "../student-dashboard/design-tokens/tailwind-palette.mjs";
import { COURSE_VARIANTS } from "../student-dashboard/phase-1/course-variants.mjs";
import { outputFile } from "../clean_urls.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = rel => readFileSync(join(ROOT, rel), "utf8");
const TOKENS_DIR = "student-dashboard/design-tokens";

test("generated color files match colors.json", () => {
  for (const [file, render] of Object.entries(OUTPUTS)) {
    assert.equal(read(join(TOKENS_DIR, file)), render(), `${file} is out of date: run node ${TOKENS_DIR}/build-tokens.mjs`);
  }
});

test("every dashboard text color passes WCAG AA on white and on its tint", () => {
  for (const [name, c] of [...Object.entries(TOKENS.roles), ...Object.entries(TOKENS.subjects)]) {
    assert.ok(contrast(c.text, "#FFFFFF") >= 4.5, `${name} text ${c.text} on white is ${contrast(c.text, "#FFFFFF")}:1`);
    assert.ok(contrast(c.text, c.tint) >= 4.5, `${name} text ${c.text} on ${c.tint} is ${contrast(c.text, c.tint)}:1`);
  }
});

test("brand, success and danger match the website's role colors", () => {
  const site = read("site_shell.mjs") + read("index.html");
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  for (const role of ["brand", "success", "danger"]) {
    assert.match(site, new RegExp(`--color-${role}: ${rgb(TOKENS.roles[role].light)};`), `${role} light differs from the site`);
    assert.match(site, new RegExp(`--color-${role}: ${rgb(TOKENS.roles[role].dark)};`), `${role} dark differs from the site`);
  }
});

test("every program on the site belongs to exactly one subject family", () => {
  const urlMap = JSON.parse(read("docs/url-map.json"));
  const programs = new Set(Object.values(urlMap).map(u => u.match(/^\/programs\/([^/]+)\/$/)?.[1]).filter(Boolean));
  const owner = new Map();
  for (const [family, s] of Object.entries(TOKENS.subjects)) {
    for (const slug of s.courses) {
      assert.ok(!owner.has(slug), `${slug} is in both ${owner.get(slug)} and ${family}`);
      owner.set(slug, family);
    }
  }
  const missing = [...programs].filter(p => !owner.has(p) && !TOKENS.notCourses.includes(p));
  assert.deepEqual(missing, [], "add these programs to a family's courses in colors.json (or to notCourses if they are overview pages)");
  const unknown = [...owner.keys()].filter(slug => !programs.has(slug));
  assert.deepEqual(unknown, [], "these slugs in colors.json are not programs on the site");
});

test("COLOR-CODE.md lists every color in colors.json", () => {
  const doc = read("student-dashboard/COLOR-CODE.md");
  const hexes = new Set(JSON.stringify(TOKENS).match(/#[0-9A-F]{6}/g));
  const missing = [...hexes].filter(h => !doc.includes(h));
  assert.deepEqual(missing, [], "COLOR-CODE.md is missing these values from colors.json");
  assert.ok(doc.includes(`v${TOKENS.version}`), "COLOR-CODE.md title should carry the colors.json version");
});

test("dashboard pages are built, private and wired to the site", () => {
  for (const id of Object.keys(DASHBOARD_PAGES)) {
    const file = outputFile(id);
    assert.ok(existsSync(join(ROOT, file)), `${file} should be built`);
    const html = read(file);
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/, `${file} must be noindex`);
    assert.match(html, /id="dashboard-guard"/, `${file} must send signed-out visitors to login`);
    assert.match(html, /id="dashboard-wiring"/, `${file} needs the logo and logout wiring`);
    assert.doesNotMatch(html, /href="\/(student|quiz)\//, `${file} still links to platform-only routes`);
    for (const label of ["Dashboard", "Calendar", "Settings"]) {
      assert.doesNotMatch(html, new RegExp(`<a href="#"[^>]*>(?:(?!</a>)[\\s\\S])*?>${label}</span>`), `${file}: sidebar "${label}" is not linked`);
    }
  }
});

test("signing in opens the dashboard and the account menu links to it", () => {
  assert.match(read("login/index.html"), /let back = "\.\.\/dashboard\/";/, "login should land on the dashboard");
  assert.match(read("signup/index.html"), /let back = "\.\.\/dashboard\/";/, "signup should land on the dashboard");
  const home = read("index.html");
  for (const [key, path] of [["dashboard", "dashboard/"], ["courses", "dashboard/courses/"], ["calendar", "dashboard/calendar/"], ["billing", "dashboard/billing/"], ["settings", "dashboard/settings/"]]) {
    assert.ok(home.includes(`href="${path}" data-app-link="${key}"`), `account menu ${key} should open ${path}`);
  }
});

test("colors.json uses real steps of its Tailwind families", () => {
  const find = hex => Object.entries(PALETTE).flatMap(([fam, steps]) => Object.entries(steps).filter(([, h]) => h === hex.toLowerCase()).map(([n]) => `${fam}-${n}`));
  for (const [name, r] of Object.entries(TOKENS.roles)) for (const hex of [r.light, r.text, r.tint]) assert.ok(find(hex).length, `${name} ${hex} is not a Tailwind color`);
  for (const [name, s] of Object.entries(TOKENS.subjects)) {
    for (const key of ["color", "text", "tint", "dark"]) assert.ok(find(s[key]).some(c => c.startsWith(`${s.tailwind}-`)), `${name} ${key} ${s[key]} is not ${s.tailwind}`);
  }
});

test("lesson content inside the course player is never recolored", () => {
  const lessons = html => html.match(/<article\b[\s\S]*?<\/article>/g) || [];
  const saved = lessons(read("student-dashboard/phase-1/platform-snapshots/course-ap-chemistry.html"));
  assert.ok(saved.length, "the AP Chemistry course page should contain its lesson");
  const built = lessons(read("dashboard/courses/ap-chemistry/index.html").replace(/\.\.\/\.\.\/assets\/ap-chemistry-unit-1-mole-concept\.png/g, "unit1img1.png"));
  assert.deepEqual(built, saved, "lesson HTML must stay exactly as saved (only the image path may change)");
});

test("built dashboard pages follow the color code", () => {
  const OLD = /(?<![\w-])(?:[a-z-]+:)*(?:bg|text|border|ring|from|via|to|divide|fill|stroke|outline|placeholder)(?:-[trblxy])?-(?:ap-)?(?:gray|blue|purple|teal|cyan|green|red|yellow|orange|violet)-\d{2,3}(?![\w-])/g;
  const SUBJECT = new Set(Object.values(TOKENS.subjects).map(s => s.tailwind));
  for (const id of Object.keys(DASHBOARD_PAGES)) {
    const file = outputFile(id);
    const html = read(file).replace(/<article\b[\s\S]*?<\/article>/g, ""); // lesson content keeps its own colors
    // Subject families (orange, violet, teal...) are allowed only as course colors; everything listed here is a leftover.
    const leftovers = [...new Set(html.match(OLD) || [])].filter(c => !SUBJECT.has(c.replace(/^.*?-(?:[trblxy]-)?([a-z]+)-\d+$/, "$1")));
    assert.deepEqual(leftovers, [], `${file} still uses platform colors`);
    assert.doesNotMatch(html, /from-(?!slate)([a-z]+)-\d+(?:\/\d+)? (?:via-\S+ )?to-(?!\1-)(?!slate)[a-z]+-\d+/, `${file} has a two-color gradient`);
    assert.match(html, /assets\/color-code\.css/, `${file} must load the color-code CSS`);
  }
  assert.ok(existsSync(join(ROOT, "dashboard/assets/color-code.css")));
});

test("course pages built from a template keep none of the template course's content", () => {
  for (const [slug, variant] of Object.entries(COURSE_VARIANTS)) {
    const html = read(`dashboard/courses/${slug}/index.html`);
    const leftover = html.match(variant.leftovers);
    assert.equal(leftover, null, `${slug} still mentions "${leftover?.[0]}" from ${variant.template}`);
  }
  assert.match(read("dashboard/courses/index.html"), /href="ap-physics-1\/"/, "My Courses should open AP Physics 1");
});
