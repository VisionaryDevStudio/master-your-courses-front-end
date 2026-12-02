# Phase 1: Platform Student Area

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
| Platform colors (blue, purple, teal, gray, red, green…) | The [color code](../COLOR-CODE.md), via `recolor.mjs`: brand buttons and links, subject-colored course cards, slate grays, status colors. The CSS for the new classes is generated into `dashboard/assets/color-code.css`. |

## Known gaps

- **Messages** has no page yet, so it does nothing.
- **AP Physics 1** has no saved platform page yet, so it is built from the AP Biology course page with Physics names (units and lessons from `Content/AP Physics 1`). Replace it with a real snapshot once the course exists on the platform: save it as `course-ap-physics-1.html` and point its entry in `build.mjs` at that file.
- **Quiz buttons** (`/quiz/start/…`) need the platform; they do nothing on the site.
- **A few colors set in inline styles** (about 30 hex values in the calendar and course pages) keep their original colors; only Tailwind classes are recolored.
- **Data** is sample data from the snapshots (courses, sessions, invoices), not the signed-in student's.

## Updating a page

Save the new version of the page from the platform, put it in `platform-snapshots/` under the same name, and run `node build_sitemap_pages.mjs`. If the sidebar labels change, update `LINK_BY_LABEL` in `build.mjs`.
