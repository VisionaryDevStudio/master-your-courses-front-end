# Master Your Courses — Front-End

User-facing HTML/CSS/JS front-end, shared interactive navigation & consultation shell, centralized EdTech SEO / Schema.org engine, and 240-route site architecture for **Master Your Courses**.

## Developer Quick-Start Map

| File / Folder | URL Route | Purpose |
| :--- | :--- | :--- |
| **`index.html`** | `/` | **Main Homepage (Live)** — Hero, By The Numbers, University Marquee, 4-Track Interactive Programs Showcase, 6-Step Methodology, Mentors & Profile Modal, Video Track Record, Facebook Reviews Carousel, FAQ Accordion, Qualifying Consultation `<dialog>`, Floating Advisor Concierge, and 5-Column Footer. |
| **`programs/index.html`** | `/programs/` | **All Programs Directory (Live)** — Searchable, filterable directory of all 47 program hubs across 6 tracks (with direct sub-links into dedicated `1-on-1`, `Live Cohort`, and `Practice Course` pages) + side-by-side format comparison *(generated from `programs_directory_page.mjs`)*. |
| **`ap_courses_catalog.mjs`, `sat_act_catalog.mjs`, `competition_catalog.mjs` & `mcat_dat_catalog.mjs`** | *(Build modules)* | Single-source catalogs generating **22 AP Hubs + 66 AP Delivery Pages**, **1 SAT/ACT Overview + 3 Exam Hubs + 9 Delivery Pages**, **1 Competition Overview + 12 Contest Hubs + 36 Delivery Pages**, and **1 Pre-Health Overview + 2 MCAT/DAT Hubs + 6 Delivery Pages**. |
| **`login.html` & `signup.html`** | `/login/`, `/signup/` | **Student & Parent Auth Pages (Live, `noindex`)** — Unified Student/Parent Sign In and Create Free Account pages with Google SSO button, deferred `:user-invalid` validation, password visibility toggle, and Masumeh Rajaie (U of T) student proof *(generated from `auth_pages.mjs`)*. |
| **`student-dashboard/`** | `/dashboard/` | **Student Dashboard (React app, `noindex`)** — the signed-in student area, built from the developer's React dashboard repo into `dashboard/` (`node student-dashboard/react-app/build.mjs`). Sign-in lands here. Has its own Dashboard phase switcher (P1–P3 are stages of the React dashboard), separate from the Public Pages one. Start with [`student-dashboard/README.md`](student-dashboard/README.md). |
| **`sitemap.html`** | `/sitemap/` | **Visual Architecture Map (`noindex, follow`)** — Interactive overview of all **240 routes** with `Live` vs. `Soon` status badges. |
| **`site_shell.mjs`** | *(Build module)* | Single-source shared shell that extracts `<header>`, `<dialog id="consultation-modal">`, and `<footer>` directly from `index.html` and rewrites relative paths (`./` vs. `../`) across all inner routes. |
| **`seo_schemas.mjs`** | *(Build module)* | Centralized EdTech SEO & Schema.org `@graph` builders (`EducationalOrganization`, `WebSite` + `SearchAction`, `Person` faculty profiles, `Course` + `CourseInstance`, `Book` + `Product`, `WebApplication`, `LearningResource` + `Article`, `EducationEvent`, `BreadcrumbList`, `FAQPage`, `VideoObject`) and canonical URL helper. |
| **`build_sitemap_pages.mjs`** | *(Build script)* | Generates inner pages, `sitemap.html`, `sitemap.xml`, and a branded `404.html` (noindex, root-absolute links). Coming Soon hub pages auto-list their child routes (section hubs via breadcrumb parent, format hubs via `formats`) so every route is crawlable. Unfinished placeholder routes automatically emit `noindex, follow` and stay out of `sitemap.xml` until marked `status: "live"`. |
| **`sitemap.xml` & `robots.txt`** | `/sitemap.xml`, `/robots.txt` | Auto-generated XML sitemap of live indexable routes + search & AI answer-engine crawler rules. |

### Folder Structure
- **`/programs/*`** — Goal hubs, format hubs (`1-on-1`, `Live Cohorts`, `On-Demand Practice Courses`), all 22 AP courses, Digital SAT & ACT, 12 Math/Science/CS Olympiads, MCAT & DAT pre-health tracks, and High School / University 1-on-1 tutoring.
- **`/books/*`** — Textbooks & Exam Workbooks store routes *(linked strictly in `<footer>`)*.
- **`/resources/`, `/practice/`, `/mock-exams/`, `/solutions/`, `/tools/`, `/guides/`, `/workshops/`, `/blog/`** — 5-pillar free SEO & lead-generation wing.
- **Root Company, Portal & Legal** — `pricing.html`, `schools.html` (*For Schools & Educators*), `about.html`, `methodology.html`, `mentors.html`, `results.html`, `faq.html`, `careers.html`, `contact.html`, `book-consultation.html`, `whatsapp.html`, `login.html` (*Student & Parent Sign In*), `signup.html` (*Student & Parent Sign Up*), `privacy.html`, `terms.html`, `refund-policy.html`, `cookies.html`, `social.html`.

## Scripts & Verification

Regenerate inner pages, `sitemap.html`, and `sitemap.xml`:

```bash
node build_sitemap_pages.mjs
```

Run the automated UI, accessibility, motion, SEO/Schema.org, and link-integrity test suite:

```bash
node --test tests/*.test.mjs
```

Preview locally through a small server (folder URLs such as `about/` don't open from disk):

```bash
python3 -m http.server 8000     # then open http://localhost:8000/
```

### Clean URLs

Pages are published at clean, nested URLs (`/about/`, `/programs/ap-biology/on-demand-course/`), each built as `folder/index.html`. Generator code still names pages by their old file path (`programs/ap-biology.html`); the last build step (`clean_urls.mjs`) writes each page to its folder and rewrites every link, canonical tag and sitemap entry. The full old-to-new list is in `docs/url-map.json`. Hosting requirements and redirects: [`docs/clean-urls-developer-guide.md`](docs/clean-urls-developer-guide.md).

## Pre-Production Deployment Note
Pages currently load Tailwind Play CDN (`cdn.tailwindcss.com`) for zero-build previewing during front-end iteration. Before production launch, compile Tailwind CSS statically at build time and serve `.webp`/`.avif` portrait assets for maximum Core Web Vitals / Lighthouse performance.
