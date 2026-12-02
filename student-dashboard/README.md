# Student Dashboard

Everything about the signed-in student area lives in this folder: the pages, the color code, the build script and the tools. The built pages are published on the site at **`/dashboard/`**.

## Folder map

```text
student-dashboard/
├── README.md                  ← you are here
├── COLOR-CODE.md              ← color rules, values and where each color goes
├── color-palette.html         ← color plates: open in a browser (generated)
├── design-tokens/
│   ├── colors.json            ← THE source of truth for every dashboard color
│   ├── build-tokens.mjs       ← turns colors.json into the three generated files
│   ├── colors.css             ← CSS variables + subject helper classes (generated)
│   ├── tailwind-palette.mjs   ← Tailwind color scales the recolor step writes CSS for
│   └── tailwind-preset.cjs    ← Tailwind preset for the platform (generated)
├── phase-1/
│   ├── README.md              ← what phase 1 is, page list, what's wired, known gaps
│   ├── build.mjs              ← wires the snapshots into the site at /dashboard/
│   ├── recolor.mjs            ← puts the snapshots on the color code at build time
│   ├── course-variants.mjs    ← course pages built from a template (AP Physics 1)
│   └── platform-snapshots/    ← saved pages from the live platform (kept as-is)
│       ├── dashboard.html, calendar.html, my-courses.html, one-on-one.html,
│       │   billing.html, settings.html, course-ap-biology.html, course-ap-chemistry.html
│       ├── extras/            ← reference pages that aren't published on their own
│       └── images/
├── phase-2/
│   └── README.md              ← placeholder until the phase 2 files are added
└── tools/
    └── check-colors.mjs       ← lists colors that break the color code
```

Outside this folder, the dashboard touches:

| File | Why |
|---|---|
| `dashboard/` (site root) | The **built** pages, served at `/dashboard/`. Generated, so don't edit them; edit the snapshots or `phase-1/build.mjs`. |
| `build_sitemap_pages.mjs` | Runs the dashboard build and the color-token build with the rest of the site. |
| `account_menu.mjs` | The site header's account menu links (Dashboard, My Courses, Calendar, Billing, Settings). |
| `auth_pages.mjs` | Signing in or up sends the student to `/dashboard/`. |
| `tests/student-dashboard.test.mjs` | Checks the color code, the pages and the sign-in wiring. |

## Phases

| Phase | What it is | Status |
|---|---|---|
| **Phase 1** | The live platform's student area (Django), saved as pages and linked into the site | Live on the site at `/dashboard/`. See [phase-1/README.md](phase-1/README.md). |
| **Phase 2** | Next version of the dashboard | Not added yet. See [phase-2/README.md](phase-2/README.md). |

## Common tasks

All commands run from the `html-version` folder.

| I want to… | Do this |
|---|---|
| Build the site, including the dashboard | `node build_sitemap_pages.mjs` |
| Run all checks | `node --test tests/*.test.mjs` |
| Preview locally | `python3 -m http.server 8000`, then open http://localhost:8000/dashboard/ |
| See the color plates | Open `student-dashboard/color-palette.html` in a browser |
| Change a color | Edit `design-tokens/colors.json`, then run the build. See [COLOR-CODE.md](COLOR-CODE.md#changing-a-color). |
| Add a new course to a color family | Add its program slug to that family's `courses` list in `colors.json` |
| Check a page against the color code | `node student-dashboard/tools/check-colors.mjs path/to/page.html` |
| Update a phase 1 page | Replace the file in `phase-1/platform-snapshots/` (keep its name), then run the build |

## How sign-in works (prototype)

1. The student signs in or signs up on `/login/` or `/signup/` and lands on `/dashboard/`.
2. Opening any `/dashboard/` page while signed out sends the student to `/login/`, then back to that page.
3. The dashboard shows the signed-in student's name in the header and greeting.
4. **Logout** signs out and returns to the homepage.

The session is a front-end stand-in kept in the browser (`localStorage`). **For the developer:** the platform's real session replaces it. See the `DEV:` notes in `account_menu.mjs` and `phase-1/build.mjs`.
