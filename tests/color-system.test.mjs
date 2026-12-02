import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "./clean-url-fs.mjs";
import { COLOR_ROLE_CSS, COLOR_TOKENS_TAILWIND } from "../site_shell.mjs";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Pull "name: value" pairs out of a config or CSS snippet, ignoring quotes and comments
const tokenPairs = text =>
  [...text.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--color-[a-z]+|brand|accent|success|rating|danger|9[05]0|800):\s*["']?([^"',;\n]+)/g)]
    .map(([, k, v]) => `${k}=${v.trim()}`);

const shellTokens = tokenPairs(COLOR_TOKENS_TAILWIND);
const shellCss = tokenPairs(COLOR_ROLE_CSS);

test("defines the five role colors and three navy surfaces once in the shared shell", () => {
  for (const role of ["brand", "accent", "success", "rating", "danger"]) {
    assert.ok(shellTokens.some(t => t.startsWith(`${role}=rgb(var(--color-${role})`)), `missing ${role}`);
  }
  assert.deepEqual(
    shellTokens.filter(t => /^(950|900|800)=/.test(t)),
    ["950=#060b17", "900=#0b1222", "800=#121b30"]
  );
  // light + dark value for every role variable
  assert.equal(shellCss.length, 10);
});

test("keeps the hand-written homepage color system in sync with the shared shell", () => {
  const home = read("index.html");
  for (const pair of [...shellTokens, ...shellCss]) {
    assert.ok(tokenPairs(home).includes(pair), `index.html is missing or differs on ${pair}`);
  }
});

test("injects the shared color system into every generated page family", () => {
  for (const page of ["about.html", "careers.html", "contact.html", "faq.html", "results.html", "login.html", "signup.html", "programs/index.html", "programs/ap-biology.html", "programs/ap-biology-cohort.html", "programs/ap-biology-1-on-1.html"]) {
    const html = read(page);
    assert.match(html, /success: "rgb\(var\(--color-success\) \/ <alpha-value>\)"/, `${page} lacks the color tokens`);
    assert.match(html, /--color-success: 4 120 87;/, `${page} lacks the role variables`);
  }
});

test("uses one purple (violet) and three navies across page sources", () => {
  const sources = ["index.html", "site_shell.mjs", "about_page.mjs", "careers_page.mjs", "contact_page.mjs", "faq_page.mjs", "ap_biology_pages.mjs", "results_page.mjs", "auth_pages.mjs", "programs_directory_page.mjs", "build_sitemap_pages.mjs"]
    .map(read)
    .join("\n");
  assert.doesNotMatch(sources, /\bpurple-\d/);
  assert.doesNotMatch(sources, /#(070d1b|121d38|9333ea)\b/i);
});

test("keeps the editorial look: no gradient text, blurred glow blobs, or tinted glow shadows", () => {
  const files = ["index.html", "site_shell.mjs", "about_page.mjs", "careers_page.mjs", "contact_page.mjs", "faq_page.mjs", "ap_biology_pages.mjs", "results_page.mjs", "auth_pages.mjs", "programs_directory_page.mjs", "build_sitemap_pages.mjs"];
  for (const file of files) {
    const src = read(file);
    assert.doesNotMatch(src, /bg-clip-text/, `${file}: gradient text`);
    // A big blurred color shape (blur-3xl or blur-[NNpx]) is a glow blob; backdrop-blur glass panels are fine
    assert.doesNotMatch(src, /(?<!backdrop-)blur-(3xl|\[\d+px\])/, `${file}: blurred glow blob`);
    assert.doesNotMatch(src, /shadow-(indigo|violet|emerald|purple)-\d+\/\d+/, `${file}: tinted glow shadow`);
  }
});
