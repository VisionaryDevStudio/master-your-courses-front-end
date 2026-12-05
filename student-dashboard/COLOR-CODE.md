# Student Dashboard Color Code (v1.0.0)

> **Status (2026-12-04): not applied.** The dashboard is now the React app ([react-app/](react-app/README.md)), which uses its own colors. This code is kept for later; to apply it there, add `design-tokens/tailwind-preset.cjs` to the app's Tailwind config and load `design-tokens/colors.css`.

The dashboard uses the website's brand, so a student moving from the site to their dashboard sees one product. Every color has one job.

- **See it:** open [color-palette.html](color-palette.html) in a browser to view the color plates.
- **Values:** [design-tokens/colors.json](design-tokens/colors.json) is the single source of truth. `colors.css`, `tailwind-preset.cjs` and `color-palette.html` are generated from it. Never edit those three by hand.
- **Website colors:** [../COLORS.md](../COLORS.md). Brand, success and danger here are the same values.

## What this covers (and what it doesn't)

This color code is for the **dashboard screens only**: header, sidebar, cards, buttons, badges, calendar, billing, settings and the course player around a lesson.

It does **not** cover course content. Lessons, lesson HTML, PDFs, slides, diagrams and question banks keep their own colors, and must not use the classes or variables from this code. That way the dashboard colors can change at any time without changing any content. The build leaves lesson content inside the course player untouched.

## The six rules

1. **Brand indigo is for anything clickable.** Buttons, links, the selected sidebar item and focus rings look the same in every course.
2. **Status colors have one meaning each.** Success means done, warning means due soon, danger means error. Always show them with an icon or a word.
3. **Subject colors only label which course something belongs to.** Use them for the card stripe, course icon, subject tag, calendar event and progress bar. Never put them on a button, and never put text on top of a subject color.
4. **A new course takes its family's color.** Never invent a new one. The test suite fails if a program on the site has no family.
5. **Formats get a label, not a color.** 1-on-1, Cohort and On-Demand are words or icons.
6. **Color never stands alone.** The course name or status word always sits next to it, for colorblind students.

## Role colors

| Role | Fill (light) | Text (light) | Tint | Dark mode | Use it for | Never for |
|---|---|---|---|---|---|---|
| **Brand** | `#4F46E5` | `#4F46E5` | `#EEF2FF` | `#818CF8` | Primary buttons, links, selected sidebar item, focus rings, logo text, avatar circle | Labeling a subject; decoration |
| **Success** | `#047857` | `#047857` | `#ECFDF5` | `#34D399` | Completed lessons, correct answers, paid invoices, attended sessions | Buttons; subjects |
| **Warning** | `#F59E0B` | `#B45309` | `#FFFBEB` | `#FBBF24` | Due soon, payment due, trial ending, review stars | Errors; buttons |
| **Danger** | `#E11D48` | `#BE123C` | `#FFF1F2` | `#FB7185` | Errors, failed payments, wrong answers, cancel subscription, the dot on a "Live now" badge | Join Live, Logout or any normal button |

The site's violet `accent` is **not** used in the dashboard, because violet is the Physics subject color here.

## Neutrals (slate only, no `gray-*`)

| Job | Light | Dark | Tailwind |
|---|---|---|---|
| Headings | `#0F172A` | `#FFFFFF` | slate-900 |
| Body text | `#475569` | `#D4D4D8` | slate-600 |
| Captions, hints | `#64748B` | `#A1A1AA` | slate-500 |
| Borders, dividers | `#E2E8F0` | `#1E293B` | slate-200 |
| Hover background | `#F1F5F9` | `#121B30` | slate-100 |
| Page background | `#F8FAFC` | `#060B17` | slate-50 |
| Cards, sidebar, header | `#FFFFFF` | `#0B1222` | white |

## Subject families

Every program on the site belongs to exactly one family.

| Family | Color | Tag text | Tag tint | Dark | Programs |
|---|---|---|---|---|---|
| **Math** | `#0284C7` | `#0369A1` | `#F0F9FF` | `#38BDF8` | AP Calc AB/BC, AP Precalc, AP Stats, AMC 8/10/12, AIME, USAMO, MATHCOUNTS, Waterloo CEMC |
| **Physics** | `#7C3AED` | `#6D28D9` | `#F5F3FF` | `#A78BFA` | AP Physics 1, 2, C Mechanics, C E&M, F=ma, USAPhO |
| **Chemistry** | `#EA580C` | `#C2410C` | `#FFF7ED` | `#FB923C` | AP Chemistry, USNCO |
| **Biology & Pre-health** | `#65A30D` | `#4D7C0F` | `#F7FEE7` | `#A3E635` | AP Biology, AP Environmental Science, USABO, MCAT, DAT |
| **Computer Science** | `#0D9488` | `#0F766E` | `#F0FDFA` | `#2DD4BF` | AP CSA, AP CSP, USACO |
| **Humanities & Social Sciences** | `#C026D3` | `#A21CAF` | `#FDF4FF` | `#E879F9` | AP English Lang/Lit, AP US/World History, AP Gov, AP Human Geo, AP Macro/Micro, AP Psych |
| **Test Prep** | `#DB2777` | `#BE185D` | `#FDF2F8` | `#F472B6` | SAT, ACT, PSAT |
| **Tutoring, Mentorship & Admissions** | `#475569` | `#334155` | `#F1F5F9` | `#94A3B8` | High school / university / course tutoring, 1-on-1 mentorship, IB, admissions counseling, research and science-fair mentorship |

The exact program list for each family is the `courses` array in `colors.json`.

## Where each color goes

| Part of the dashboard | Color |
|---|---|
| "Master Your Courses" logo text | Brand |
| Sidebar item, normal | Slate-700 text, slate-100 on hover |
| Sidebar item, selected | Brand text on brand tint |
| Logout | Slate text, like other sidebar items (not red) |
| Primary button (Continue, Join Live, Save, Pay) | White text on brand |
| Secondary button | Slate-700 text, white background, slate-200 border |
| Links ("View All", "View Calendar") | Brand |
| Avatar circle | Brand text on brand tint (no gradients) |
| Course card | White card, **subject** stripe on top, **subject** tag, brand button |
| Course progress bar | **Subject** color on slate-100 track |
| Calendar event | **Subject** dot or left border, with the course name |
| "Live now" badge | Danger dot + the word "Live", slate text |
| Quiz answer feedback | Success (correct) / danger (incorrect), with ✓ / ✗ and a word |
| Invoice status | Paid = success, Due = warning, Failed = danger |
| Focus ring | Brand |

## Using it in code

**Any page:** load `design-tokens/colors.css` once, then:

```html
<article class="subject-chemistry">
  <div class="subject-stripe h-1.5"></div>
  <span class="subject-chip">Chemistry</span>
  <a class="btn" style="background: rgb(var(--color-brand))">Continue</a>
</article>
```

**Tailwind (the platform):** add the preset to `tailwind.config.js`:

```js
presets: [require("./tailwind-preset.cjs")]
```

That gives `bg-brand`, `bg-brand-tint`, `text-success-text`, `bg-danger/10`, `bg-subject-math`, `bg-subject-physics-tint`, `text-subject-chemistry-text` and so on. These classes are for dashboard templates only. Don't use them in lesson content (see [What this covers](#what-this-covers-and-what-it-doesnt)).

## Moving the phase 1 platform onto the code

`node student-dashboard/tools/check-colors.mjs` lists every off-code color in the old platform pages (`old-platform-pages/platform-snapshots/`) with its replacement (last run: 2,239 uses in the saved platform pages). `old-platform-pages/recolor.mjs` can apply these swaps to those pages. The big swaps:

| Today | Becomes |
|---|---|
| `gray-*` | `slate-*` at the same step |
| `blue-*`, `indigo-*`, `purple-*`, `ap-purple-*` on buttons, links, selected items | Brand |
| `ap-teal-*`, `teal-*` on course cards | That course's subject color |
| `green-*` | Success |
| `red-*` | Danger for errors only; Join Live becomes brand, Logout becomes slate |
| `yellow-*`, `amber-*` | Warning |
| Purple-to-teal avatar gradient | Brand tint circle with brand initials |

Run it with `--strict` in CI to stop new off-code colors from coming back.

## Contrast

Every text color passes WCAG AA (4.5:1) on white and on its own tint. The test suite checks this. Subject *fill* colors are for stripes, dots and bars, not text: several are under 4.5:1 with white text, which is why rule 3 forbids text on them.

## Changing a color

Change it in `colors.json`, bump `version`, run `node student-dashboard/design-tokens/build-tokens.mjs` (or the site build), and update the tables above. `tests/student-dashboard.test.mjs` fails if this file, the generated files or the contrast drift from `colors.json`.
