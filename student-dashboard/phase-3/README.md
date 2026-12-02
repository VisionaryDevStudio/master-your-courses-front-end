# Phase 3 dashboard

The Phase 3 student dashboard is a separate React app (Vite, React Router) that the developer works on in its own private repo:

| | |
|---|---|
| Repo | `VisionaryDevStudio/masteryourcoursesreactdashboard-reactversion` |
| Branch | `main` |
| Folder | `masteryourcoursesphase3reactdashboard/` |

(Set in [source.json](source.json).) This site never edits that app. It only builds a copy into **`dashboard-phase-3/`** at the site root, so the P3 setting of the phase switcher can open it with the same local server as the rest of the site.

## Rebuild after the developer changes the app

From the `html-version` folder (needs `gh` signed in to GitHub and an internet connection):

```sh
node student-dashboard/phase-3/build.mjs      # or: --source /path/to/masteryourcoursesphase3reactdashboard
node build_sitemap_pages.mjs
```

`dashboard-phase-3/BUILD-INFO.json` records which commit was built.

## What the build changes (in a temporary copy only)

| Change | Why |
|---|---|
| Vite `base` is `/dashboard-phase-3/`, and `<BrowserRouter>` gets a matching `basename` | The app expects to be at the site root |
| `"/graphs/…"` and `"/logo/…"` image paths point into `/dashboard-phase-3/` | Otherwise they would load the website's own folders |
| Each route (`dashboard/`, `calendar/`, `course/<id>/`) gets its own `index.html` | So a plain static server can open those addresses directly |
| `npm install` without the lock file | The app's `package-lock.json` has entries with no version, which `npm ci` rejects |

## Routes

`/dashboard-phase-3/` and `/dashboard-phase-3/dashboard/` (overview), `/calendar/`, `/course/<id>/` for ap-biology, ap-chemistry, ap-physics, ap-calculus, ap-statistics, ap-computer-science, ap-environmental-science, sat, act.

The app also links to `/billing`, `/settings`, `/messages`, `/explore` and `/tutoring/…`, which have no pages yet and show its "not found" page.

## For the developer

- Please regenerate `package-lock.json` (`rm package-lock.json && npm install`): `npm ci` currently fails with "Invalid Version".
- If the app will live under a sub-path when hosted, keep `basename={import.meta.env.BASE_URL.replace(/\/$/, "")}` on `<BrowserRouter>`, and load public images with `` `${import.meta.env.BASE_URL}graphs/…` `` instead of `"/graphs/…"`.
- When the app has its own address, point `PHASE3_DASHBOARD_DIR` in `account_menu.mjs` at it and delete `dashboard-phase-3/`.
