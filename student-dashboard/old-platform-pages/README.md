# Old platform pages (reference only)

> **Not built or linked (2026-12-04).** The React dashboard ([../react-app/](../react-app/README.md)) replaced these pages at `/dashboard/`. They are kept to show how the live platform's student area looks and works. `build.mjs` is no longer run by the site build; the addresses below are where these pages used to be published.


Phase 1 is the student area of the live platform (the Django app), saved as pages and linked into the website so that signing in on the site opens it.

The snapshots in `platform-snapshots/` are kept exactly as saved. They load the platform's own stylesheet (`myc.nyc3.cdn.digitaloceanspaces.com/static/css/tailwind.css`), so they look like the real platform. All site wiring happens in `build.mjs` when the site is built.

## Pages

| Published at | Snapshot | Original file name | Sidebar label |
|---|---|---|---|
| `/dashboard/` | `dashboard.html` | `dashboard_standalone.html` | Dashboard |
| `/dashboard/calendar/` | `calendar.html` | `calendar_standalone.html` | Calendar |
| `/dashboard/courses/` | `my-courses.html` | `self_paced_courses_standalone.html` | My Programs → Bootcamp Courses |
| `/dashboard/courses/ap-biology/` | `course-ap-biology.html` | `subscription_detail_standalone.html` | (course card) |
| `/dashboard/courses/ap-chemistry/` | `course-ap-chemistry.html` | `apchemcourse.html` | (course card) |
| `/dashboard/courses/ap-physics-1/` | built from `course-ap-biology.html` (see `course-variants.mjs`) | — | (course card) |
| `/dashboard/one-on-one/` | `one-on-one.html` | `oneonone_standalone.html` | My Programs → One-on-One Tutoring |
| `/dashboard/billing/` | `billing.html` | `billing_standalone.html` | Billing & Subscriptions |
| `/dashboard/settings/` | `settings.html` | `profile_standalone.html` | Settings |

`extras/lesson-ap-chemistry-1-1-1.html` (originally `note.html`) is the AP Chemistry lesson "1.1.1 Mole Concept" on its own. The same lesson is already inside the AP Chemistry course page, so it isn't published separately; it's kept as a reference for how lesson content looks in the player.

`images/ap-chemistry-unit-1-mole-concept.png` (originally `unit1img1.png`) is the lesson's figure. The build copies it to `dashboard/assets/`.

## What the build changes

| In the snapshots | On the site |
|---|---|
| Sidebar links, "View All", "View Calendar" (`href="#"`) | Link to the matching dashboard page |
| Course card "Continue" buttons for AP Biology, AP Chemistry and AP Physics 1 | Open those course pages |
| `/student/dashboard/`, `/student/calendar/` (platform routes) | `/dashboard/`, `/dashboard/calendar/` |
| Sample student "Sarah" in the header and greeting | The signed-in student's first name and initial |
| Logo (`navigateHome()`) | Goes to the homepage |
| Logout | Signs out and goes to the homepage |
| — | Sign-in check: signed-out visitors go to `/login/` and come back |
| — | `noindex`, so search engines skip these pages |
| Colors | Unchanged (see [Colors](#colors)) |

## Colors

The dashboard shows the **platform's original colors**, exactly as your developer built them (`DASHBOARD_THEME = null` in `build.mjs`; a test checks every page against its saved copy).

Two other color systems are ready but switched off:

| Setting in `build.mjs` | Result |
|---|---|
| `DASHBOARD_THEME = "code"` | The dashboard color code ([../COLOR-CODE.md](../COLOR-CODE.md)) |
| `DASHBOARD_THEME = "phase3"` | The Phase 3 colors (`myc-dashboard-colors.css`) with indigo as the main color |
| An entry in `PREVIEWS` | A second copy of the dashboard in another color system, with a switch on every page to compare |

## Known gaps

- **Messages** has no page yet, so it does nothing.
- **AP Physics 1** has no saved platform page yet, so it is built from the AP Biology course page with Physics names (units and lessons from `Content/AP Physics 1`). Replace it with a real snapshot once the course exists on the platform: save it as `course-ap-physics-1.html` and point its entry in `build.mjs` at that file.
- **Quiz buttons** (`/quiz/start/…`) need the platform; they do nothing on the site.
- **Data** is sample data from the snapshots (courses, sessions, invoices), not the signed-in student's.

## Updating a page

Save the new version of the page from the platform, put it in `platform-snapshots/` under the same name, and run `node build_sitemap_pages.mjs`. If the sidebar labels change, update `LINK_BY_LABEL` in `build.mjs`.
