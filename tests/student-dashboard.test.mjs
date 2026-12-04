import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { OUTPUTS, TOKENS, contrast } from "../student-dashboard/design-tokens/build-tokens.mjs";
import { PALETTE } from "../student-dashboard/design-tokens/tailwind-palette.mjs";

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

const BUILT = existsSync(join(ROOT, "dashboard/BUILD-INFO.json"));
const NOT_BUILT = !BUILT && "not built (node student-dashboard/react-app/build.mjs)";

test("sign-in, the account menu and the basket open the React dashboard in every dashboard phase", () => {
  for (const page of ["login/index.html", "signup/index.html"]) {
    assert.match(read(page), /let back = "\.\.\/dashboard\/dashboard\/";/, `${page}: signing in lands on the React dashboard`);
  }
  const home = read("index.html");
  for (const [key, path] of [["dashboard", "dashboard/dashboard/"], ["calendar", "dashboard/calendar/"]]) {
    assert.ok(home.includes(`<li><a class="acct-item" href="${path}" data-app-link="${key}"`), `account menu ${key} should open ${path}`);
  }
  assert.doesNotMatch(home, /data-app-link="(courses|billing|settings)"/, "the React dashboard has no My Courses, Billing or Settings pages yet");
  assert.doesNotMatch(home, /dashboard-phase-3\//, "nothing links to the old Phase 3 address");
  assert.match(read("about/index.html"), /href="\.\.\/dashboard\/dashboard\/" data-app-link="dashboard"/, "dashboard links follow the page's folder depth");
  assert.match(read("basket/index.html"), /data-bk-done-primary href="\.\.\/dashboard\/dashboard\/"/, "basket's Go to My Dashboard opens the React dashboard");
  assert.equal((home.match(/data-set-dash-phase="[123]"/g) ?? []).length, 3, "the Dashboard switcher has its own P1, P2 and P3 buttons");
  assert.match(home, /html\[data-dashboard-phase="1"\] :is\(\[data-dash-phase="2"\], \[data-dash-phase="3"\]\)/, "dashboard P1 hides items for dashboard P2 and P3");
  assert.match(home, /html\[data-dashboard-phase="2"\] \[data-dash-phase="3"\]/, "dashboard P2 hides items for dashboard P3");
});

test("the React dashboard build works from /dashboard/", { skip: NOT_BUILT }, () => {
  const info = JSON.parse(read("dashboard/BUILD-INFO.json"));
  assert.equal(info.base, "/dashboard/");
  for (const route of info.routes) assert.ok(existsSync(join(ROOT, "dashboard", route, "index.html")), `route /${route} needs its own page`);
  const index = read("dashboard/index.html");
  assert.match(index, /noindex/);
  assert.match(index, /src="\/dashboard\/assets\//);
  for (const file of readdirSync(join(ROOT, "dashboard/assets")).filter(f => f.endsWith(".js"))) {
    assert.doesNotMatch(read(`dashboard/assets/${file}`), /"\/(graphs|logo)\//, `${file} loads images from the site root instead of /dashboard/`);
  }
});

test("every React dashboard page has the Dashboard phase switcher once", { skip: NOT_BUILT }, () => {
  for (const route of JSON.parse(read("dashboard/BUILD-INFO.json")).routes) {
    const html = read(join("dashboard", route, "index.html"));
    assert.equal(html.split('<div id="mdps">').length, 2, `/dashboard/${route} needs the switcher once`);
    assert.equal(html.split('<script id="mdps-init">').length, 2, `/dashboard/${route} sets the phase before the app paints`);
    assert.ok(html.indexOf('id="mdps-init"') < html.indexOf("</head>"), `/dashboard/${route}: the phase is set in <head>`);
  }
});

test("colors.json uses real steps of its Tailwind families", () => {
  const find = hex => Object.entries(PALETTE).flatMap(([fam, steps]) => Object.entries(steps).filter(([, h]) => h === hex.toLowerCase()).map(([n]) => `${fam}-${n}`));
  for (const [name, r] of Object.entries(TOKENS.roles)) for (const hex of [r.light, r.text, r.tint]) assert.ok(find(hex).length, `${name} ${hex} is not a Tailwind color`);
  for (const [name, s] of Object.entries(TOKENS.subjects)) {
    for (const key of ["color", "text", "tint", "dark"]) assert.ok(find(s[key]).some(c => c.startsWith(`${s.tailwind}-`)), `${name} ${key} ${s[key]} is not ${s.tailwind}`);
  }
});
