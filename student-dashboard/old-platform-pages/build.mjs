/*
 * NOT RUN (2026-12-04): the React dashboard replaced these pages at /dashboard/. Kept for reference;
 * running buildDashboard() would overwrite the React build in dashboard/. See ../README.md.
 */
/**
 * Phase 1 student dashboard, served on the site at /dashboard/.
 *
 * The pages in platform-snapshots/ are saved copies of the live platform's student area
 * (they load the platform's own tailwind.css). They are kept untouched; this module wires them
 * into the site at build time (called from build_sitemap_pages.mjs):
 * - sidebar, header and course-card links point at each other instead of "#" or platform routes
 * - the header shows the signed-in visitor's name instead of the sample student "Sarah"
 * - visitors who are not signed in are sent to the login page, then back
 * - Logout signs out and returns to the homepage; the logo goes to the homepage
 * - colors: the platform's original colors (DASHBOARD_THEME = null). recolor.mjs can switch them to
 *   the dashboard color code or the Phase 3 colors, and PREVIEWS can build a comparison copy.
 *
 * Front-end prototype. DEV: when the real platform is connected, point the account menu
 * (APP_LINKS in account_menu.mjs) at the platform and retire these copies.
 * See ../README.md for the folder map and ../COLOR-CODE.md for colors.
 */
import { readFileSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { renderAccountHead } from "../../account_menu.mjs";
import { THEMES, colorCodeCss, recolor } from "./recolor.mjs";
import { COURSE_VARIANTS, applyCourseVariant } from "./course-variants.mjs";
import { withDashboardSwitcher } from "../dashboard_phase_switcher.mjs";

const SOURCE_DIR = "student-dashboard/old-platform-pages/platform-snapshots";

/** Page ID (old-style path, published as a clean folder URL) -> snapshot file. */
export const DASHBOARD_PAGES = {
  "dashboard/index.html": "dashboard.html",
  "dashboard/calendar.html": "calendar.html",
  "dashboard/courses.html": "my-courses.html",
  "dashboard/courses/ap-biology.html": "course-ap-biology.html",
  "dashboard/courses/ap-chemistry.html": "course-ap-chemistry.html",
  "dashboard/courses/ap-physics-1.html": { variant: "ap-physics-1" }, // built from a template, see course-variants.mjs
  "dashboard/one-on-one.html": "one-on-one.html",
  "dashboard/billing.html": "billing.html",
  "dashboard/settings.html": "settings.html"
};

export const DASHBOARD_HOME = "dashboard/index.html";
export const COLOR_CSS = "dashboard/assets/color-code.css";

/**
 * Which colors the dashboard is built in:
 *   null     the platform's original colors, exactly as saved (current choice, 2026-12-02)
 *   "code"   the dashboard color code (../COLOR-CODE.md)
 *   "phase3" the Phase 3 dashboard colors with indigo as the main color
 */
export const DASHBOARD_THEME = null;

/**
 * Color previews: full copies of the dashboard in another color system, so it can be compared
 * with the current one before deciding. Each page gets a small switch to flip between the two.
 * To drop a preview, delete its entry here and rebuild.
 */
export const PREVIEWS = {
  // Switched off for now. To compare again, add for example:
  // "phase-3-colors": { theme: "phase3", css: "dashboard/assets/color-preview-phase-3.css", label: "Phase 3 colors (indigo main)" }
};
const previewPageId = (pageId, slug) => pageId.replace(/^dashboard\//, `dashboard/${slug}/`);
export const PREVIEW_PAGES = Object.keys(PREVIEWS).flatMap(slug => Object.keys(DASHBOARD_PAGES).map(id => previewPageId(id, slug)));
/** Image name as the snapshots reference it -> [file in images/, where the built site serves it]. */
const IMAGE_ASSETS = { "unit1img1.png": ["ap-chemistry-unit-1-mole-concept.png", "dashboard/assets/ap-chemistry-unit-1-mole-concept.png"] };

/** Sidebar / button label -> page it opens. Labels not listed (Messages, Physics) keep "#". */
const LINK_BY_LABEL = {
  "Dashboard": "dashboard/index.html",
  "Calendar": "dashboard/calendar.html",
  "View Calendar": "dashboard/calendar.html",
  "Bootcamp Courses": "dashboard/courses.html",
  "One-on-One Tutoring": "dashboard/one-on-one.html",
  "Billing & Subscriptions": "dashboard/billing.html",
  "Settings": "dashboard/settings.html"
};

/** Platform routes in the saved pages -> site pages ("#" where the prototype has no page yet). */
const PLATFORM_ROUTES = [
  [/href="\/student\/dashboard\/"/g, "dashboard/index.html"],
  [/href="\/student\/calendar\/"/g, "dashboard/calendar.html"],
  [/href="\/quiz\/start\/[^"]*"/g, "#"]
];

const textOf = html => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

function wireLinks(html, rel) {
  // "View All" sits under a section heading; it opens that section's page.
  let lastHeading = "";
  return html.replace(/<h2[^>]*>([\s\S]*?)<\/h2>|<a href="#"([^>]*)>([\s\S]*?)<\/a>/g, (whole, heading, attrs, inner) => {
    if (heading !== undefined) { lastHeading = textOf(heading); return whole; }
    const label = textOf(inner);
    let target = LINK_BY_LABEL[label];
    if (label === "View All") target = /tutoring/i.test(lastHeading) ? "dashboard/one-on-one.html" : /bootcamp|course/i.test(lastHeading) ? "dashboard/courses.html" : undefined;
    if (label === "Logout") return `<a href="${rel("index.html")}" data-dash-signout${attrs}>${inner}</a>`;
    return target ? `<a href="${rel(target)}"${attrs}>${inner}</a>` : whole;
  });
}

/** The course cards on My Courses: each "Continue" button opens its course. */
function wireCourseCards(html, rel) {
  const courses = [["AP Biology", "dashboard/courses/ap-biology.html"], ["AP Chemistry", "dashboard/courses/ap-chemistry.html"], ["AP Physics 1", "dashboard/courses/ap-physics-1.html"]];
  return html.replace(/<h3[^>]*>([^<]*)<\/h3>([\s\S]*?)<a href="#"/g, (whole, title, between) => {
    const hit = courses.find(([name]) => title.startsWith(name));
    return hit && !between.includes("<h3") ? whole.replace(/<a href="#"$/, `<a href="${rel(hit[1])}"`) : whole;
  });
}

function showSignedInName(html) {
  return html
    // Header chip and greeting: the sample student "Sarah" becomes the signed-in visitor.
    .replace(/(<span class="hidden md:block text-sm font-medium">)\s*Sarah\s*(<\/span>)/g, "$1<span data-acct-first>Sarah</span>$2")
    .replace(/Hi, Sarah!/g, "Hi, <span data-acct-first>Sarah</span>!")
    .replace(/(<div class="h-8 w-8 rounded-full[^"]*flex items-center justify-center[^"]*">)S(<\/div>)/g, "$1<span data-acct-initials>S</span>$2");
}

function headBlock(rel, css) {
  const login = rel("login.html");
  return `<meta name="robots" content="noindex, nofollow">${css ? `
  <link rel="stylesheet" href="${rel(css)}" type="text/css">` : ""}
  ${renderAccountHead()}
  <script id="dashboard-guard">
    // Prototype sign-in gate. DEV: the platform's own session check replaces this.
    if (!window.MYC_USER) {
      location.replace("${login}?next=" + encodeURIComponent(location.href));
    }
  </script>`;
}

function footScript(rel) {
  const home = rel("index.html");
  return `<script id="dashboard-wiring">
    window.navigateHome = function () { location.href = window.MYC_LOCAL_URL ? window.MYC_LOCAL_URL("${home}") : "${home}"; };
    document.addEventListener("click", function (e) {
      var out = e.target.closest && e.target.closest("[data-dash-signout]");
      if (!out) return;
      e.preventDefault();
      window.MYC_AUTH && window.MYC_AUTH.signOut();
      location.href = window.MYC_LOCAL_URL ? window.MYC_LOCAL_URL(out.href) : out.href;
    });
  </script>`;
}

/** Copies the images the dashboard pages use into the site's assets. */
export function copyDashboardAssets(rootDir) {
  for (const [file, target] of Object.values(IMAGE_ASSETS)) {
    mkdirSync(join(rootDir, dirname(target)), { recursive: true });
    copyFileSync(join(rootDir, SOURCE_DIR, "images", file), join(rootDir, target));
  }
}

/** The small switch between the current colors and a preview (fixed, bottom left; inline styles so no theme recolors it). */
function compareSwitch(label, href) {
  return `<a id="color-preview-switch" href="${href}" style="position:fixed;left:16px;bottom:16px;z-index:9999;display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#0F172A;color:#fff;font:600 13px/1.2 Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px rgb(15 23 42/.25)">${label} &rarr;</a>`;
}

/**
 * HTML for one dashboard page, with links written relative to its page ID (clean_urls fixes them up).
 * With a preview slug, the page is built in that preview's colors and its links stay inside the preview.
 */
export function renderDashboardPage(pageId, rootDir, previewSlug = null) {
  const entry = DASHBOARD_PAGES[pageId];
  const variant = entry.variant && COURSE_VARIANTS[entry.variant];
  const source = variant
    ? applyCourseVariant(readFileSync(join(rootDir, SOURCE_DIR, variant.template), "utf8"), variant)
    : readFileSync(join(rootDir, SOURCE_DIR, entry), "utf8");
  const preview = previewSlug && PREVIEWS[previewSlug];
  const outId = preview ? previewPageId(pageId, previewSlug) : pageId;
  const fromDir = posix.dirname(outId);
  // Links to other dashboard pages stay inside the preview; assets and site pages are shared.
  const inTree = target => (preview && /^dashboard\/(?!assets\/)/.test(target) ? previewPageId(target, previewSlug) : target);
  const rel = target => posix.relative(fromDir, inTree(target));
  const relShared = target => posix.relative(fromDir, target);

  const theme = preview ? THEMES[preview.theme] : DASHBOARD_THEME && THEMES[DASHBOARD_THEME];
  let html = theme ? recolor(source, theme) : source;
  for (const [pattern, target] of PLATFORM_ROUTES) html = html.replace(pattern, `href="${target === "#" ? "#" : rel(target)}"`);
  for (const [name, [, target]] of Object.entries(IMAGE_ASSETS)) html = html.split(name).join(rel(target));
  html = wireCourseCards(wireLinks(html, rel), rel);
  html = showSignedInName(html);
  html = html.replace("</head>", `  ${headBlock(rel, theme ? (preview ? preview.css : COLOR_CSS) : null)}\n</head>`);
  const [slug, other] = Object.entries(PREVIEWS)[0] || [];
  const toggle = preview ? compareSwitch("Show current colors", relShared(pageId)) : slug ? compareSwitch(`Preview: ${other.label}`, relShared(previewPageId(pageId, slug))) : "";
  html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${toggle}\n${footScript(rel)}\n</body>`);
  return withDashboardSwitcher(html, "builtin");
}

/**
 * Builds every dashboard page: copies images, writes the color-code CSS the recolored pages
 * need, then hands each page to writePage (the site's clean-URL writer).
 */
export function buildDashboard(rootDir, writePage) {
  rmSync(join(rootDir, "dashboard"), { recursive: true, force: true }); // generated: start clean so switched-off previews disappear
  copyDashboardAssets(rootDir);
  const builds = [[null, DASHBOARD_THEME ? COLOR_CSS : null], ...Object.entries(PREVIEWS).map(([slug, p]) => [slug, p.css])];
  for (const [slug, css] of builds) {
    const pages = Object.keys(DASHBOARD_PAGES).map(id => [slug ? previewPageId(id, slug) : id, renderDashboardPage(id, rootDir, slug)]);
    if (css) {
      mkdirSync(join(rootDir, dirname(css)), { recursive: true });
      writeFileSync(join(rootDir, css), colorCodeCss(pages.map(([, html]) => html)), "utf8");
    }
    for (const [id, html] of pages) writePage(id, html);
  }
}
