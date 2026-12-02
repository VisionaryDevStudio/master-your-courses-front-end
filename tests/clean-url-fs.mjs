/**
 * Test helpers for clean URLs.
 *
 * Pages are built to folders (programs/ap-biology.html -> programs/ap-biology/index.html).
 * The tests still name pages by their internal ID (the old file path). These drop-in versions of
 * readFileSync/existsSync map an ID to its built file, and readFileSync returns the page with its
 * relative links written back as page IDs (relative to the page's old location), so assertions can
 * check which page a link points to. Absolute URLs (canonical tags, sitemap, JSON-LD) are left as
 * built, so SEO tests see the real clean URLs. Whether every built link resolves is checked
 * separately in clean-urls.test.mjs.
 */
import { existsSync as fsExists, readFileSync as fsRead } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { outputFile } from "../clean_urls.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const URL_MAP = JSON.parse(fsRead(new URL("../docs/url-map.json", import.meta.url), "utf8"));
const ID_BY_FOLDER = new Map(Object.entries(URL_MAP).map(([id, url]) => [url.slice(1), id]));

const dirOf = p => (p.includes("/") ? p.slice(0, p.lastIndexOf("/") + 1) : "");
const idOf = target => {
  const path = target instanceof URL || String(target).startsWith("file:") ? fileURLToPath(target) : String(target);
  if (!path.startsWith(ROOT)) return null;
  const rel = path.slice(ROOT.length).split(posix.sep).join("/");
  return Object.hasOwn(URL_MAP, rel) && rel !== "404.html" ? rel : null;
};

/** Built page with relative links shown as page IDs from its old location ("../../" -> "../programs/ap-biology.html"). */
export function legacyView(html, id) {
  const oldDir = dirOf(id);
  const newDir = dirOf(outputFile(id));
  return html.replace(/\b(href|src|action)="([^"]*)"/g, (whole, attr, value) => {
    if (!value || /^([a-z][a-z0-9+.-]*:|#|\/)/i.test(value)) return whole;
    const [path, tail = ""] = value.split(/(?=[?#])/);
    const resolved = posix.normalize(posix.join(newDir || ".", path)).replace(/^\.(\/|$)/, "");
    if (resolved.startsWith("..")) return whole;
    const folder = resolved === "" || path.endsWith("/") || path === "." ? (resolved ? `${resolved.replace(/\/$/, "")}/` : "") : null;
    // A page ID, or a real folder that is not a site page (the Phase 3 dashboard build).
    const target = folder !== null ? ID_BY_FOLDER.get(folder) ?? (fsExists(`${ROOT}${folder}index.html`) ? folder : null) : resolved;
    if (!target) return whole;
    // Generated pages linked up to the site root and back down ("../programs/x.html").
    // Shell pages at the root used "./x.html"; the hand-written homepage used "x.html".
    const up = oldDir ? "../".repeat(oldDir.split("/").filter(Boolean).length) : id === "index.html" ? "" : "./";
    const rel = `${up}${target}`;
    return `${attr}="${rel}${tail}"`;
  });
}

export function readFileSync(target, ...rest) {
  const id = idOf(target);
  if (!id) return fsRead(target, ...rest);
  return legacyView(fsRead(`${ROOT}${outputFile(id)}`, "utf8"), id);
}

export function existsSync(target) {
  const id = idOf(target);
  return id ? fsExists(`${ROOT}${outputFile(id)}`) : fsExists(target);
}
