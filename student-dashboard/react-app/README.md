# React dashboard

The student dashboard is a separate React app (Vite, React Router) that the developer works on in its own private repo:

| | |
|---|---|
| Repo | `VisionaryDevStudio/masteryourcoursesreactdashboard-reactversion` |
| Branch | `main` |
| Folder | `masteryourcoursesphase3reactdashboard/` |

(Set in [source.json](source.json).) This site never edits that app. It only builds a copy into **`dashboard/`** at the site root, so it opens with the same local server as the rest of the site.

## Rebuild after the developer changes the app

From the `html-version` folder (needs `gh` signed in to GitHub and an internet connection):

```sh
node student-dashboard/react-app/build.mjs      # or: --source /path/to/masteryourcoursesphase3reactdashboard
node build_sitemap_pages.mjs
```

`dashboard/BUILD-INFO.json` records which commit was built.

## What the build changes (in a temporary copy only)

| Change | Why |
|---|---|
| Vite `base` is `/dashboard/`, and `<BrowserRouter>` gets a matching `basename` | The app expects to be at the site root |
| `"/graphs/…"` and `"/logo/…"` image paths point into `/dashboard/` | Otherwise they would load the website's own folders |
| Each route (`dashboard/`, `calendar/`, `course/<id>/`) gets its own `index.html` | So a plain static server can open those addresses directly |
| The Dashboard phase switcher is added to every page | See [Phases](#phases) |
| `npm install` without the lock file | The app's `package-lock.json` has entries with no version, which `npm ci` rejects |

## Routes

`/dashboard/` and `/dashboard/dashboard/` (overview), `/dashboard/calendar/`, `/dashboard/course/<id>/` for ap-biology, ap-chemistry, ap-physics, ap-calculus, ap-statistics, ap-computer-science, ap-environmental-science, sat, act.

The app also links to `/billing`, `/settings`, `/messages`, `/explore` and `/tutoring/…`, which have no pages yet and show its "not found" page.

## Phases

The dashboard has three phases (P1 now, P2 next, P3 final), picked with the **Dashboard** switcher. The switcher does not change pages: it publishes the phase so the app can show or hide features.

| Where | What |
|---|---|
| `<html data-dashboard-phase="1">` | Set before the app paints (`"1"`, `"2"` or `"3"`) |
| `localStorage.getItem("myc_dashboard_phase")` | The same value, remembered between visits |
| `window` event `myc:dashboardphasechange` | Fired when the switcher changes; `event.detail.phase` |
| Link `?dashboard-phase=2` | Opens the dashboard in that phase |

Marking a feature for a later phase, no code needed:

```html
<section data-dash-phase="2">…</section>   <!-- hidden in P1, shown from P2 -->
<section data-dash-phase="3">…</section>   <!-- hidden until P3 -->
<p class="dash-phase-before-3">…</p>       <!-- shown in P1 and P2, replaced in P3 -->
```

In React (`data-dash-phase={2}` works too), or read the phase in code:

```tsx
const [phase, setPhase] = useState(() => Number(document.documentElement.dataset.dashboardPhase || 1));
useEffect(() => {
  const on = (e: Event) => setPhase(Number((e as CustomEvent).detail.phase));
  window.addEventListener("myc:dashboardphasechange", on);
  return () => window.removeEventListener("myc:dashboardphasechange", on);
}, []);
```

The switcher is a preview tool for reviewing the site; remove it before launch (it lives in `../dashboard_phase_switcher.mjs` and is added by `switcher.mjs`).

## For the developer

- Please regenerate `package-lock.json` (`rm package-lock.json && npm install`): `npm ci` currently fails with "Invalid Version".
- If the app will live under a sub-path when hosted, keep `basename={import.meta.env.BASE_URL.replace(/\/$/, "")}` on `<BrowserRouter>`, and load public images with `` `${import.meta.env.BASE_URL}graphs/…` `` instead of `"/graphs/…"`.
- When the app has its own address, point `DASHBOARD_DIR` in `account_menu.mjs` at it and delete `dashboard/`.
- The app's own "Dev Toggle" (bottom-right, on the calendar) is separate from these phases.
