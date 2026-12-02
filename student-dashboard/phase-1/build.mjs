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
 * - colors follow the dashboard color code (recolor.mjs + the generated dashboard/assets/color-code.css)
 *
 * Front-end prototype. DEV: when the real platform is connected, point the account menu
 * (APP_LINKS in account_menu.mjs) at the platform and retire these copies.
 * See ../README.md for the folder map and ../COLOR-CODE.md for colors.
 */
import { readFileSync, copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { renderAccountHead } from "../../account_menu.mjs";
import { colorCodeCss, recolor } from "./recolor.mjs";
import { COURSE_VARIANTS, applyCourseVariant } from "./course-variants.mjs";

const SOURCE_DIR = "student-dashboard/phase-1/platform-snapshots";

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

function headBlock(rel) {
  const login = rel("login.html");
  return `<meta name="robots" content="noindex, nofollow">
  <link rel="stylesheet" href="${rel(COLOR_CSS)}" type="text/css">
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

/** HTML for one dashboard page, with links written relative to its page ID (clean_urls fixes them up). */
export function renderDashboardPage(pageId, rootDir) {
  const entry = DASHBOARD_PAGES[pageId];
  const variant = entry.variant && COURSE_VARIANTS[entry.variant];
  const source = variant
    ? applyCourseVariant(readFileSync(join(rootDir, SOURCE_DIR, variant.template), "utf8"), variant)
    : readFileSync(join(rootDir, SOURCE_DIR, entry), "utf8");
  const fromDir = posix.dirname(pageId);
  const rel = target => posix.relative(fromDir, target);

  let html = recolor(source);
  for (const [pattern, target] of PLATFORM_ROUTES) html = html.replace(pattern, `href="${target === "#" ? "#" : rel(target)}"`);
  for (const [name, [, target]] of Object.entries(IMAGE_ASSETS)) html = html.split(name).join(rel(target));
  html = wireCourseCards(wireLinks(html, rel), rel);
  html = showSignedInName(html);
  html = html.replace("</head>", `  ${headBlock(rel)}\n</head>`);
  html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${footScript(rel)}\n</body>`);
  return html;
}

/**
 * Builds every dashboard page: copies images, writes the color-code CSS the recolored pages
 * need, then hands each page to writePage (the site's clean-URL writer).
 */
export function buildDashboard(rootDir, writePage) {
  copyDashboardAssets(rootDir);
  const pages = Object.keys(DASHBOARD_PAGES).map(id => [id, renderDashboardPage(id, rootDir)]);
  mkdirSync(join(rootDir, dirname(COLOR_CSS)), { recursive: true });
  writeFileSync(join(rootDir, COLOR_CSS), colorCodeCss(pages.map(([, html]) => html)), "utf8");
  for (const [id, html] of pages) writePage(id, html);
}
