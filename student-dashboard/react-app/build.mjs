/**
 * Builds the React student dashboard into this site at /dashboard/ so it can be reviewed with the same
 * local server as the website. The app itself is not changed: it is copied to a temporary folder,
 * adjusted there, built, and only the built files land in dashboard/.
 *
 *   node student-dashboard/react-app/build.mjs                    # fetch source.json's repo/branch from GitHub (needs gh)
 *   node student-dashboard/react-app/build.mjs --source /path/to/masteryourcoursesphase3reactdashboard
 *
 * Needs network access (npm install). Not part of the site build: run it when the app changes.
 *
 * Adjustments made in the temporary copy, so the app works from a sub-folder:
 *  - Vite base "/dashboard/" and the router's basename follow it (App.tsx <BrowserRouter>)
 *  - images the app loads from its public folder by absolute path ("/graphs/x.png") point into the sub-folder
 *  - each route (/dashboard, /calendar, /course/<id>) gets its own index.html, so a plain static server
 *    (python3 -m http.server) can open it directly
 *  - the Dashboard phase switcher is added to every page (switcher.mjs)
 * DEV: when the app is hosted on its own address, none of this is needed; point DASHBOARD_DIR in
 * account_menu.mjs to that address and delete dashboard/.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DASHBOARD_DIR } from "../../account_menu.mjs";
import { addSwitcherToDashboardBuild } from "./switcher.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE = join(HERE, "../..");
const SOURCE = JSON.parse(readFileSync(join(HERE, "source.json"), "utf8"));
const BASE = `/${DASHBOARD_DIR}`; // "/dashboard/"
const OUT = join(SITE, BASE.replace(/^\/|\/$/g, ""));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ["ignore", "inherit", "inherit"] });

const work = mkdtempSync(join(tmpdir(), "myc-phase3-"));
try {
  // 1. Get the app's source into a temporary folder.
  const argSource = process.argv.indexOf("--source");
  let app, commit = "local copy";
  if (argSource > 0) {
    app = join(work, "app");
    cpSync(process.argv[argSource + 1], app, { recursive: true, filter: p => !/node_modules|[\\/]dist([\\/]|$)/.test(p) });
  } else {
    run("gh", ["repo", "clone", SOURCE.repo, join(work, "repo"), "--", "--depth", "1", "--branch", SOURCE.branch, "-q"]);
    commit = execFileSync("git", ["-C", join(work, "repo"), "rev-parse", "--short", "HEAD"]).toString().trim();
    app = join(work, "repo", SOURCE.folder);
  }

  // 2. Install the exact versions in the app's package-lock.json. Older versions of the app have a
  //    lock file npm ci rejects ("Invalid Version"); for those, install from package.json.
  const quiet = ["--no-audit", "--no-fund", "--loglevel=error"];
  try {
    execFileSync("npm", ["ci", ...quiet], { cwd: app, stdio: ["ignore", "ignore", "pipe"] });
  } catch {
    run("npm", ["install", "--no-package-lock", ...quiet], app);
  }

  // 3. Let the router work under the sub-folder.
  const appFile = join(app, "src/App.tsx");
  const appSrc = readFileSync(appFile, "utf8");
  if (!appSrc.includes("<BrowserRouter>")) throw new Error("App.tsx: <BrowserRouter> not found; update the basename step in this script.");
  writeFileSync(appFile, appSrc.replace("<BrowserRouter>", '<BrowserRouter basename={import.meta.env.BASE_URL.replace(/\\/$/, "")}>'));

  // 4. Build into dashboard/.
  rmSync(OUT, { recursive: true, force: true });
  run("npx", ["vite", "build", "--base", BASE, "--outDir", OUT, "--emptyOutDir", "--logLevel", "warn"], app);

  // 5. Absolute paths to the app's public files -> the sub-folder.
  const publicNames = existsSync(join(app, "public")) ? readdirSync(join(app, "public")) : [];
  for (const file of readdirSync(join(OUT, "assets")).filter(f => /\.(js|css)$/.test(f))) {
    let text = readFileSync(join(OUT, "assets", file), "utf8");
    for (const name of publicNames) text = text.split(`"/${name}`).join(`"${BASE}${name}`).split(`url(/${name}`).join(`url(${BASE}${name}`);
    writeFileSync(join(OUT, "assets", file), text);
  }

  // 6. A page for every route, so each address opens on a plain static server.
  const index = readFileSync(join(OUT, "index.html"), "utf8")
    .replace("<head>", '<head>\n    <meta name="robots" content="noindex, nofollow">');
  writeFileSync(join(OUT, "index.html"), index);
  const courses = courseRoutes(app);
  for (const route of ["dashboard", "calendar", ...courses]) {
    mkdirSync(join(OUT, route), { recursive: true });
    writeFileSync(join(OUT, route, "index.html"), index);
  }

  writeFileSync(join(OUT, "BUILD-INFO.json"), `${JSON.stringify({ repo: SOURCE.repo, branch: SOURCE.branch, folder: SOURCE.folder, commit, base: BASE, routes: ["", "dashboard", "calendar", ...courses] }, null, 2)}\n`);
  addSwitcherToDashboardBuild(SITE); // the Dashboard phase switcher, on every route page (needs BUILD-INFO.json)
  console.log(`React dashboard (${commit}) built into ${BASE} with ${courses.length + 3} routes.`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

// Course pages: the ids in the app's course registry (src/config/courses.ts), or, for
// older versions of the app without one, every literal "/course/<id>" link in its source.
function courseRoutes(app) {
  const registry = join(app, "src", "config", "courses.ts");
  if (existsSync(registry)) {
    const ids = [...readFileSync(registry, "utf8").matchAll(/^\s*\{?\s*id:\s*"([a-z0-9-]+)"/gm)].map(m => m[1]);
    if (ids.length) return ids.map(id => `course/${id}`);
  }
  const sources = execFileSync("grep", ["-rhoE", String.raw`"/course/[a-z0-9-]+"`, join(app, "src")]).toString();
  return [...new Set(sources.match(/\/course\/[a-z0-9-]+/g))].map(p => p.slice(1));
}
