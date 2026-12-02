/**
 * Clean, nested public URLs.
 *
 * The page generators keep using each page's internal ID (its old file path, such as
 * "programs/ap-biology-practice-course.html"). As the last build step, every page is
 * written to its public folder as index.html and every link, canonical tag, sitemap entry
 * and structured-data URL is rewritten to match:
 *
 *   about.html                               -> /about/
 *   guides/sat-prep-guides.html              -> /guides/sat-prep-guides/
 *   programs/ap-biology.html                 -> /programs/ap-biology/
 *   programs/ap-biology-1-on-1.html          -> /programs/ap-biology/1-on-1/
 *   programs/ap-biology-cohort.html          -> /programs/ap-biology/cohort/
 *   programs/ap-biology-practice-course.html -> /programs/ap-biology/on-demand-course/
 *   programs/ap-biology-summer-head-start.html -> /programs/ap-biology/cohort/summer-head-start/
 *   programs/sat-1-on-1.html                 -> /programs/sat-prep/1-on-1/   (format pages sit under their hub)
 *
 * Links stay relative (no leading "/"), so the site also works when served from a sub-folder.
 */
import { existsSync } from "node:fs";
import { posix } from "node:path";

export const SITE_ORIGIN = "https://masteryourcourses.com";

const FORMAT_SLUG = { "1-on-1": "1-on-1", cohort: "cohort", "practice-course": "on-demand-course" };

// Format pages whose hub has a different slug (sat-1-on-1 belongs to the sat-prep hub).
const HUB_FOR_BASE = { sat: "sat-prep", act: "act-prep", psat: "psat-national-merit", mcat: "mcat-prep", dat: "dat-prep" };

// One-off program pages.
const PROGRAM_PATHS = {
  "ap-biology-summer-head-start": "ap-biology/cohort/summer-head-start",
  "ap-biology-september-yearlong": "ap-biology/cohort/september-yearlong",
  "ap-biology-january-cohort": "ap-biology/cohort/january",
  "ap-biology-spring-crash-course": "ap-biology/cohort/spring-crash-course",
  "practice-courses": "on-demand-courses"
};

// Files that keep their name: servers look for these exact files.
const KEEP_AS_FILE = new Set(["404.html"]);

function programPublicSlug(slug) {
  if (PROGRAM_PATHS[slug]) return PROGRAM_PATHS[slug];
  const m = slug.match(/^(.+)-(1-on-1|cohort|practice-course)$/);
  if (m) return `${HUB_FOR_BASE[m[1]] || m[1]}/${FORMAT_SLUG[m[2]]}`;
  return slug;
}

/** Public path of a page, with a trailing slash ("" for the homepage). Non-page paths pass through. */
export function publicPath(pagePath) {
  const clean = String(pagePath).replace(/^\.?\//, "");
  if (!clean.endsWith(".html") || KEEP_AS_FILE.has(clean)) return clean;
  if (clean.startsWith("Webinar sales pages/")) return clean; // standalone campaign pages keep their URLs
  if (clean === "index.html") return "";
  if (clean.endsWith("/index.html")) return clean.slice(0, -"index.html".length);
  const noExt = clean.slice(0, -".html".length);
  if (noExt.startsWith("programs/")) return `programs/${programPublicSlug(noExt.slice("programs/".length))}/`;
  return `${noExt}/`;
}

/** File the page is written to ("programs/ap-biology/index.html"). */
export function outputFile(pagePath) {
  const pub = publicPath(pagePath);
  return pub === "" || pub.endsWith("/") ? `${pub}index.html` : pub;
}

/** Absolute public URL of a page ("https://masteryourcourses.com/programs/ap-biology/"). */
export function toPublicUrl(pagePath) {
  const [path, rest = ""] = String(pagePath).replace(/^\.?\//, "").split(/(?=[?#])/);
  return `${SITE_ORIGIN}/${publicPath(path)}${rest}`;
}

const dirOf = p => (p.includes("/") ? p.slice(0, p.lastIndexOf("/") + 1) : "");

/** Relative link from one folder to a target ("" = site root). Folder targets keep their trailing slash. */
function relativeLink(fromDir, target) {
  const isDir = target === "" || target.endsWith("/");
  let rel = posix.relative(fromDir || ".", target || ".");
  if (isDir) rel = rel ? `${rel}/` : "./";
  return rel || "./";
}

const ASSET_EXT = "html|webp|png|jpe?g|svg|gif|avif|mp4|webm|pdf|ico|css|js|json|woff2?|ttf|xml|txt|vtt|mp3";
// A relative path to a file, not part of a longer URL or word.
const FILE_TOKEN = new RegExp(String.raw`(?<![\w/.:%@-])((?:\.\.?\/)*(?:[\w@%-]+(?:\.[\w-]+)*\/)*[\w@%-]+(?:\.[\w-]+)*\.(?:${ASSET_EXT}))(?=[?#"'\s,)\`\\]|&quot;|$)`, "g");
// A quoted value that is only a relative folder path, such as "../" or "./programs/ap-biology/".
const DIR_TOKEN = /(["'])((?:\.\.?\/)+(?:[\w-]+\/)*|(?:[\w-]+\/)+)(?=[?#]|\1)/g;
const ROOT_ABS = /(["'])\/(?!\/)([\w@%./-]*\.html)(?=[?#"'])/g;
const ORIGIN_URL = new RegExp(`${SITE_ORIGIN.replace(/[.]/g, "\\.")}/([^"'\\s<>)\\\\]*)`, "g");

/**
 * Opening a page straight from disk (file://) can't open a folder's index.html, so folder links
 * would show a file listing. This only runs on file:// and sends those clicks to folder/index.html.
 * It does nothing on a real web server.
 */
export const LOCAL_PREVIEW_SCRIPT = `<script id="local-preview-links">
    if (location.protocol === "file:") {
      window.MYC_LOCAL_URL = function (href) {
        var url = new URL(href, location.href);
        if (url.protocol === "file:" && url.pathname.slice(-1) === "/") url.pathname += "index.html";
        return url.href;
      };
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var href = window.MYC_LOCAL_URL(a.getAttribute("href"));
        if (href === a.href) return;
        e.preventDefault();
        if (a.target === "_blank") window.open(href, "_blank", "noopener"); else location.href = href;
      });
    }
  </script>`;

/**
 * Rewrites every internal reference in a page that was generated for `oldPath` so it works at
 * the page's new public location. `pages` is the set of internal page IDs; `rootDir` is used to
 * check that asset files exist. `absolute` makes links root-absolute (used for 404.html, which
 * the server shows at any URL depth).
 */
export function rewriteForCleanUrls(html, oldPath, { pages, rootDir, absolute = false }) {
  const oldDir = dirOf(oldPath);
  const newDir = dirOf(outputFile(oldPath));
  const isPage = p => pages.has(p);
  const isFolderPage = p => p === "" || folderPages.has(p);
  const folderPages = new Set([...pages].map(publicPath).filter(p => p === "" || p.endsWith("/")));
  const fileExists = p => existsSync(`${rootDir}/${p}`);
  const link = target => (absolute ? `/${target}` : relativeLink(newDir, target));

  const resolve = (token, base) => posix.normalize(posix.join(base || ".", token)).replace(/^\.(\/|$)/, "");

  // Folder links first: the file pass below produces folder links that must not be rewritten twice.
  let out = html.replace(DIR_TOKEN, (whole, quote, token) => {
    const target = resolve(token, oldDir).replace(/\/$/, "");
    const asDir = target === "" ? "" : `${target}/`;
    // A site page, or a folder built outside the page list (such as the Phase 3 dashboard).
    if (target.startsWith("..") || !(isFolderPage(asDir) || (asDir && fileExists(`${asDir}index.html`)))) return whole;
    return quote + link(asDir);
  });

  out = out.replace(FILE_TOKEN, token => {
    const fromPage = resolve(token, oldDir);
    if (fromPage.startsWith("..")) return token;
    if (isPage(fromPage)) return link(publicPath(fromPage));
    if (!fromPage.endsWith(".html") && fileExists(fromPage)) return link(fromPage);
    // Root-relative data that scripts prefix at runtime ("programs/x.html" used as prefix + path).
    if (!token.startsWith(".") && oldDir && isPage(token)) return publicPath(token);
    return token;
  });

  // Root-absolute links ("/programs/ap-prep.html") keep their root-absolute style.
  out = out.replace(ROOT_ABS, (whole, quote, path) => (isPage(path) ? `${quote}/${publicPath(path)}` : whole));

  if (!oldPath.startsWith("Webinar sales pages/") && !out.includes('id="local-preview-links"')) {
    out = out.replace("</head>", `  ${LOCAL_PREVIEW_SCRIPT}\n</head>`);
  }

  out = out.replace(ORIGIN_URL, (whole, rest) => {
    const [path, tail = ""] = rest.split(/(?=[?#])/);
    if (!path.endsWith(".html") || !isPage(path)) return whole;
    return `${SITE_ORIGIN}/${publicPath(path)}${tail}`;
  });
  return out;
}
