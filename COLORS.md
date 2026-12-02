# Color System

Every color on the site has one job. Use the role name, not a raw Tailwind color, so light and dark mode and future brand changes come from a single definition.

Where it's defined:

- `site_shell.mjs` exports `COLOR_TOKENS_TAILWIND` (Tailwind config) and `COLOR_ROLE_CSS` (light/dark variables). The shared shell and the sign-in/sign-up pages both inject these, so every generated page gets them from one place.
- `index.html` is hand-written and carries its own copy. `tests/color-system.test.mjs` fails if that copy drifts from `site_shell.mjs`, so change both together.

## Role colors

Each one switches automatically between light and dark mode, and supports opacity (`bg-brand/10`, `border-success/30`).

| Role | Class examples | Light | Dark | Use it for | Don't use it for |
|---|---|---|---|---|---|
| `brand` | `text-brand`, `bg-brand`, `ring-brand` | indigo-600 `#4f46e5` | indigo-400 `#818cf8` | Primary buttons, links, eyebrows, focus rings, active states | Decoration with no meaning |
| `accent` | `text-accent`, `bg-accent/10` | violet-600 `#7c3aed` | violet-400 `#a78bfa` | Secondary highlights, the "Personalized" pillar, gradient partners for brand | Primary actions (that's `brand`) |
| `success` | `text-success`, `bg-success/10` | emerald-700 `#047857` | emerald-400 `#34d399` | Results, grade jumps, checkmarks, "the new way", growth | Generic decoration |
| `rating` | `text-rating` | amber-500 `#f59e0b` | amber-400 `#fbbf24` | Review stars and ratings only | Warnings, buttons |
| `danger` | `text-danger`, `border-danger/30` | rose-600 `#e11d48` | rose-400 `#fb7185` | Required-field marks, form errors, destructive actions | Highlights or decoration |

There is one purple on the site: violet. Don't use Tailwind `purple-*`.

### Contrast

`success` uses emerald-700 in light mode because emerald-600 on white is about 3.8:1, below the 4.5:1 AA minimum for body text. Brighter emerald (500/600) is fine for large display text, icons and fills, but not for small text.

## Dark surfaces

Three navy layers, deepest to most raised. Use them instead of new hex values.

| Token | Hex | Use it for |
|---|---|---|
| `navy-950` | `#060b17` | Dark section bands, the dark-mode page well, inset fields and wells inside cards |
| `navy-900` | `#0b1222` | Cards and panels in dark mode |
| `navy-800` | `#121b30` | Hover and raised states on top of a card, image placeholders |

Example: `bg-white dark:bg-navy-900`, `dark:hover:bg-navy-800`.

## Neutrals

Text and borders use Tailwind `slate` (light) and `zinc` (dark):

- Headings: `text-slate-950 dark:text-white`
- Body: `text-slate-600 dark:text-zinc-300`
- Captions: `text-slate-500 dark:text-zinc-400`
- Borders: `border-slate-200/90 dark:border-white/10`

## Third-party brand colors

Google, Facebook, Trustpilot and similar logo colors keep their official hex values. They are logos, not part of this system.

## Student dashboard

The signed-in dashboard shares `brand`, `success` and `danger` with the site and adds a `warning` role and eight subject-family colors for labeling courses. See [student-dashboard/COLOR-CODE.md](student-dashboard/COLOR-CODE.md); a test keeps the shared values identical.

## Adding a color

Don't. If a new job really needs one, add it here with its role, its light and dark values and its contrast check, then add it to both configs.
