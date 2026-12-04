/**
 * Recolors the phase 1 platform pages at build time. The snapshots stay untouched.
 *
 * Two color systems ("themes") are built:
 *  - code:   the dashboard color code (../COLOR-CODE.md), published at /dashboard/
 *  - phase3: the Phase 3 React dashboard colors (myc-dashboard-colors.css) with brand indigo as
 *            the main color instead of its navy/purple, published as a preview at
 *            /dashboard/phase-3-colors/ so the two can be compared
 *
 * Steps, in order (each theme decides what they do):
 *  1. One-offs: logo text, header avatar, Logout.
 *  2. Course cards: card accents take the course's color.
 *  3. Buttons (white text on a solid color).
 *  4. Everything else, family by family (e.g. gray -> slate, blue -> indigo).
 *  5. Gradients: collapsed to solid brand (code) or kept (phase3).
 *
 * Lesson content (<article> blocks, e.g. the AP Chemistry lesson inside its course page) is left
 * exactly as it is: course content is outside the dashboard color systems.
 *
 * The platform's tailwind.css only has the classes the platform already uses, so
 * colorCodeCss() writes the CSS for every new color class the pages end up with.
 */
import { PALETTE } from "../design-tokens/tailwind-palette.mjs";
import { TOKENS } from "../design-tokens/build-tokens.mjs";

const UTIL = String.raw`bg|text|border(?:-[trblxy])?|ring(?:-offset)?|from|via|to|divide|fill|stroke|outline|decoration|placeholder|accent|caret`;
const OLD_FAMILIES = String.raw`(?:ap-)?(?:gray|blue|purple|violet|teal|cyan|green|red|yellow|orange)`;
const OLD_CLASS = new RegExp(String.raw`(?<![\w-])((?:[a-z-]+:)*)(${UTIL})-(${OLD_FAMILIES})-(\d{2,3})(\/\d+)?(?![\w-])`, "g");
const NEW_FAMILIES = Object.keys(PALETTE).join("|");
const NEW_CLASS = new RegExp(String.raw`(?<![\w-])((?:[a-z-]+:)*)(${UTIL})-(${NEW_FAMILIES})-(\d{2,3})(?:\/(\d+))?(?![\w-])`, "g");
// Families set in steps 1-3 are written as "zz<family>" until step 4 is done, so it can't remap them.
const HOLD = "zz";

const courseSlug = title => title.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(/\s+/).join("-");

/** Code theme: the subject family of a course ("AP Physics 1 Bootcamp" -> "violet"). */
function subjectFamily(title) {
  const words = courseSlug(title).split("-");
  for (let n = words.length; n > 1; n--) {
    const hit = Object.values(TOKENS.subjects).find(s => s.courses.includes(words.slice(0, n).join("-")));
    if (hit) return hit.tailwind;
  }
  return null;
}

/** Phase 3 theme, Rule B: course color codes from myc-dashboard-colors.css (coral = Tailwind orange, ap-purple = violet). */
const PHASE3_COURSES = [
  ["ap-biology", "teal"], ["ap-chemistry", "orange"], ["ap-physics", "violet"], ["ap-calculus", "red"],
  ["ap-statistics", "blue"], ["ap-computer-science-a", "zinc"], ["ap-environmental-science", "emerald"], ["sat", "slate"], ["act", "red"]
];
const phase3Course = title => PHASE3_COURSES.find(([slug]) => courseSlug(title).startsWith(slug))?.[1] || null;

export const THEMES = {
  code: {
    label: "Dashboard color code",
    families: { gray: "slate", blue: "indigo", purple: "indigo", violet: "indigo", teal: "indigo", cyan: "indigo", green: "emerald", red: "rose", yellow: "amber", orange: "amber" },
    darkenStatusText: true,
    oneOffs: [
      [/font-bold text-blue-800/g, "font-bold text-indigo-600"],
      [/bg-gradient-to-br from-ap-teal-500 to-ap-purple-600 flex items-center justify-center text-white/g, "bg-indigo-50 flex items-center justify-center text-indigo-700"],
      [/(class="[^"]*?)text-red-500 hover:bg-red-50("[^>]*>[\s\S]{0,800}?>Logout<)/g, "$1text-slate-700 hover:bg-slate-100$2"]
    ],
    courseColor: subjectFamily,
    programColor: null, // the whole card takes the course color
    buttonFamily: label => (/cancel|delete|remove/i.test(label) ? "rose" : "indigo"),
    collapseGradients: true
  },
  phase3: {
    label: "Phase 3 colors, indigo main",
    // ap-purple was the platform's main accent (sidebar, links, Save) -> main indigo;
    // Tailwind purple is used for tutoring (Rule A: tutoring = purple) -> violet (= ap-purple in the Phase 3 sheet).
    families: { gray: "slate", blue: "indigo", "ap-purple": "indigo", purple: "violet", violet: "violet", "ap-teal": "teal", teal: "teal", cyan: "teal", green: "emerald", red: "red", yellow: "amber", orange: "orange" },
    darkenStatusText: false,
    oneOffs: [
      [/font-bold text-blue-800/g, "font-bold text-indigo-600"],
      // Phase 3 avatar gradient: teal-500 -> purple-600
      [/from-ap-teal-500 to-ap-purple-600/g, `from-${HOLD}teal-500 to-${HOLD}violet-600`]
    ],
    courseColor: phase3Course,
    // Course cards take the course color (Rule B) on stripe, icon and border; the program type shows in its label.
    // (Rule A's teal for self-paced cards is not used on cards: it made AP Biology and every other course look alike.)
    programColor: null,
    buttonFamily: label =>
      /cancel|delete|remove/i.test(label) ? "red"                // destructive
      : /continue learning|go to course/i.test(label) ? "indigo"  // course-card buttons: main indigo
      : /join live/i.test(label) ? "blue"                         // Rule A: live classes / group = blue
      : /book|confirm booking/i.test(label) ? "violet"            // Rule A: tutoring = purple
      : null,                                                     // otherwise the family mapping decides
    collapseGradients: false
  }
};

function oneOffs(html, theme) {
  return theme.oneOffs.reduce((out, [pattern, replacement]) => out.replace(pattern, replacement), html);
}

function courseCards(html, theme) {
  const cards = [...html.matchAll(/<h3[^>]*>\s*(AP [^<]+?)\s*<\/h3>/g)];
  for (const m of cards.reverse()) {
    const course = theme.courseColor(m[1]);
    if (!course) continue;
    const start = html.lastIndexOf('<div class="bg-white rounded-lg border', m.index);
    const end = html.indexOf("</a>", m.index);
    if (start < 0 || end < 0 || m.index - start > 3000) continue;
    const card = theme.programColor || course;
    let block = html.slice(start, end);
    block = block.replace(new RegExp(String.raw`(?<![\w-])((?:[a-z-]+:)*(?:${UTIL})-)(?:ap-)?(?:teal|purple|cyan|blue)-(\d{2,3})`, "g"), `$1${HOLD}${card}-$2`);
    // Course art on My Courses and the icon chip on the dashboard always carry the course color.
    block = block.replace("from-slate-100 to-slate-200", `from-${HOLD}${course}-50 to-${HOLD}${course}-100`).replace('class="text-slate-400"', `class="text-${HOLD}${course}-600"`)
      .replace(new RegExp(`bg-${HOLD}${card}-100 flex items-center justify-center text-${HOLD}${card}-700`), `bg-${HOLD}${course}-100 flex items-center justify-center text-${HOLD}${course}-700`);
    if (!theme.programColor) block = block.replace(`h-2 bg-${HOLD}${card}-500`, `h-2 bg-${HOLD}${card}-600`); // stripe = the subject color itself
    html = html.slice(0, start) + block + html.slice(end);
  }
  return html;
}

function buttons(html, theme) {
  return html.replace(/<(a|button)\b([^>]*)>([\s\S]{0,600}?)<\/\1>/g, (whole, tag, attrs, inner) => {
    if (!/\btext-white\b/.test(attrs) || !/(?<![\w-])bg-(?!white|black|transparent|gradient|opacity|clip)[a-z-]+-\d{2,3}/.test(attrs)) return whole;
    const family = theme.buttonFamily(inner.replace(/<[^>]+>/g, " "));
    if (!family) return whole;
    const recolored = attrs.replace(new RegExp(String.raw`(?<![\w-])((?:[a-z-]+:)*(?:bg|from|via|to)-)(?:${OLD_FAMILIES}|${HOLD}[a-z]+)-(\d{2,3})`, "g"), `$1${HOLD}${family}-$2`);
    return `<${tag}${recolored}>${inner}</${tag}>`;
  });
}

function families(html, theme) {
  return html.replace(OLD_CLASS, (whole, variants, util, fam, shade, opacity = "") => {
    const target = theme.families[fam] || theme.families[fam.replace(/^ap-/, "")];
    let s = shade;
    if (theme.darkenStatusText && util === "text" && ["emerald", "rose", "amber"].includes(target) && (shade === "500" || shade === "600")) s = "700";
    if (theme.darkenStatusText && util === "text" && fam === "yellow" && shade === "400") s = "500"; // rating stars
    return `${variants}${util}-${target}-${s}${opacity}`;
  });
}

function gradients(html, theme) {
  if (!theme.collapseGradients) return html;
  return html.replace(/(["'`])([^"'`<>]*\bbg-gradient-to-[^"'`<>]*)\1/g, (whole, q, cls) => {
    const fam = kind => cls.match(new RegExp(String.raw`(?:^|\s)${kind}-([a-z]+)-\d`))?.[1];
    const from = fam("from"), to = fam("to");
    if (!from || !to || from === to || from === "slate" || to === "slate") return whole;
    return q + cls.replace(/((?:[a-z-]+:)*(?:from|via|to)-)[a-z]+-(\d{2,3})/g, "$1indigo-$2") + q;
  });
}

const LESSON = /<article\b[\s\S]*?<\/article>/g;

export function recolor(html, theme = THEMES.code) {
  // Set lesson content aside, recolor the dashboard around it, then put the lessons back unchanged.
  const lessons = [];
  const shell = html.replace(LESSON, lesson => `\u0000lesson${lessons.push(lesson) - 1}\u0000`);
  let out = oneOffs(shell, theme);
  out = courseCards(out, theme);
  out = buttons(out, theme);
  out = families(out, theme);
  out = gradients(out, theme).replace(new RegExp(`${HOLD}(${NEW_FAMILIES})`, "g"), "$1");
  return out.replace(/\u0000lesson(\d+)\u0000/g, (_, i) => lessons[Number(i)]);
}

/* ---------- CSS for the color classes the recolored pages use ---------- */

const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 };
const PSEUDO = { hover: ":hover", focus: ":focus", "focus-visible": ":focus-visible", "focus-within": ":focus-within", active: ":active", disabled: ":disabled", checked: ":checked", first: ":first-child", last: ":last-child" };
const PARENT = { "group-hover": ".group:hover ", "group-focus": ".group:focus ", "peer-checked": ".peer:checked~", "peer-focus": ".peer:focus~" };
const UTIL_ORDER = ["bg", "from", "via", "to", "border", "divide", "ring", "ring-offset", "outline", "text", "decoration", "placeholder", "fill", "stroke", "accent", "caret"];
const esc = cls => cls.replace(/[:/.]/g, "\\$&");

function declarations(util, hex, alpha) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const c = `rgb(${r} ${g} ${b} / ${alpha})`, clear = `rgb(${r} ${g} ${b} / 0)`;
  const side = util.match(/^border-([trblxy])$/)?.[1];
  if (side) return { x: ["left", "right"], y: ["top", "bottom"], t: ["top"], r: ["right"], b: ["bottom"], l: ["left"] }[side].map(s => `border-${s}-color: ${c}`).join("; ");
  return {
    bg: `background-color: ${c}`, text: `color: ${c}`, border: `border-color: ${c}`, divide: `border-color: ${c}`,
    ring: `--tw-ring-color: ${c}`, "ring-offset": `--tw-ring-offset-color: ${c}`, outline: `outline-color: ${c}`,
    decoration: `text-decoration-color: ${c}`, placeholder: `color: ${c}`, fill: `fill: ${c}`, stroke: `stroke: ${c}`,
    accent: `accent-color: ${c}`, caret: `caret-color: ${c}`,
    from: `--tw-gradient-from: ${c} var(--tw-gradient-from-position); --tw-gradient-to: ${clear} var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)`,
    via: `--tw-gradient-to: ${clear} var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), ${c} var(--tw-gradient-via-position), var(--tw-gradient-to)`,
    to: `--tw-gradient-to: ${c} var(--tw-gradient-to-position)`
  }[util];
}

function rule(cls, variants, util, family, shade, opacity) {
  const hex = PALETTE[family]?.[shade];
  if (!hex) return null;
  let selector = `.${esc(cls)}`;
  let media = null;
  for (const v of variants.split(":").filter(Boolean).reverse()) {
    if (PSEUDO[v]) selector += PSEUDO[v];
    else if (PARENT[v]) selector = PARENT[v] + selector;
    else if (BREAKPOINTS[v]) media = BREAKPOINTS[v];
    else return null; // a variant this mini-generator doesn't know: leave it to the platform CSS
  }
  if (util === "divide") selector += " > :not([hidden]) ~ :not([hidden])";
  if (util === "placeholder") selector += "::placeholder";
  const css = `${selector} { ${declarations(util, hex, opacity ? Number(opacity) / 100 : 1)} }`;
  return { css: media ? `@media (min-width: ${media}px) { ${css} }` : css, media: media || 0, variant: variants ? 1 : 0, util: UTIL_ORDER.indexOf(util.replace(/^border-[trblxy]$/, "border")) };
}

/** CSS for every color-code class used in the given pages, base rules first, then states, then breakpoints. */
export function colorCodeCss(pages) {
  const seen = new Map();
  for (const html of pages) {
    for (const m of html.replace(LESSON, "").matchAll(NEW_CLASS)) {
      if (seen.has(m[0])) continue;
      const r = rule(m[0], m[1], m[2], m[3], m[4], m[5]);
      if (r) seen.set(m[0], r);
    }
  }
  const rules = [...seen.values()].sort((a, b) => a.media - b.media || a.variant - b.variant || a.util - b.util);
  return `/* Dashboard color code: CSS for the color classes used by the phase 1 pages.
 * Generated by student-dashboard/old-platform-pages/recolor.mjs during the site build. Do not edit.
 * Loaded after the platform's tailwind.css. Rules: student-dashboard/COLOR-CODE.md */
${rules.map(r => r.css).join("\n")}
`;
}
