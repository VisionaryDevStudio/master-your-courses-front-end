/**
 * Builds the dashboard color files from colors.json (the single source of truth):
 *   colors.css            CSS variables + subject helper classes (any page, any framework)
 *   tailwind-preset.cjs   Tailwind preset for the platform's tailwind.config.js
 *   ../color-palette.html Visual color plates with hex codes, uses and contrast
 *
 * Run: node student-dashboard/design-tokens/build-tokens.mjs
 * The site build (build_sitemap_pages.mjs) also runs it, and tests/student-dashboard.test.mjs
 * fails if the generated files are out of date.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
export const TOKENS = JSON.parse(readFileSync(join(HERE, "colors.json"), "utf8"));
const GENERATED = "Generated from colors.json by build-tokens.mjs. Do not edit by hand.";

const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" ");
const luminance = hex => {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
/** WCAG contrast ratio between two hex colors, rounded to one decimal. */
export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
};
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function renderCss({ roles, neutrals, subjects } = TOKENS) {
  const light = [], dark = [];
  for (const [k, r] of Object.entries(roles)) {
    light.push(`  --color-${k}: ${channels(r.light)}; /* ${r.light} */`, `  --color-${k}-text: ${channels(r.text)}; /* ${r.text} */`, `  --color-${k}-tint: ${channels(r.tint)}; /* ${r.tint} */`);
    dark.push(`  --color-${k}: ${channels(r.dark)}; /* ${r.dark} */`, `  --color-${k}-text: ${channels(r.dark)};`);
  }
  for (const [k, n] of Object.entries(neutrals)) {
    light.push(`  --neutral-${k}: ${channels(n.light)}; /* ${n.light} */`);
    dark.push(`  --neutral-${k}: ${channels(n.dark)}; /* ${n.dark} */`);
  }
  for (const [k, s] of Object.entries(subjects)) {
    light.push(`  --subject-${k}: ${channels(s.color)}; /* ${s.color} */`, `  --subject-${k}-text: ${channels(s.text)}; /* ${s.text} */`, `  --subject-${k}-tint: ${channels(s.tint)}; /* ${s.tint} */`);
    dark.push(`  --subject-${k}: ${channels(s.dark)}; /* ${s.dark} */`, `  --subject-${k}-text: ${channels(s.dark)};`);
  }
  const subjectClasses = Object.keys(subjects).map(k =>
    `.subject-${k} { --subject: var(--subject-${k}); --subject-text: var(--subject-${k}-text); --subject-tint: var(--subject-${k}-tint); }`).join("\n");
  return `/* Student dashboard color code v${TOKENS.version}. ${GENERATED}
 * Values are RGB channels so opacity works: rgb(var(--color-brand) / 0.1).
 * Usage rules: ../COLOR-CODE.md
 */
:root {
${light.join("\n")}
}

.dark {
${dark.join("\n")}
}

/* Subject families. Put .subject-<family> on a course card, course header or calendar event;
   the helpers below then pick up that subject's color. */
${subjectClasses}
.dark [class*="subject-"] { --subject-tint: var(--subject) / 0.16; }

.subject-stripe { background-color: rgb(var(--subject)); }
.subject-chip { background-color: rgb(var(--subject-tint)); color: rgb(var(--subject-text)); }
.subject-dot { background-color: rgb(var(--subject)); }
.subject-progress { background-color: rgb(var(--subject)); }
`;
}

export function renderPreset({ roles, subjects } = TOKENS) {
  const role = k => `      ${JSON.stringify(k)}: { DEFAULT: "rgb(var(--color-${k}) / <alpha-value>)", text: "rgb(var(--color-${k}-text) / <alpha-value>)", tint: "rgb(var(--color-${k}-tint) / <alpha-value>)" }`;
  const subject = k => `        ${JSON.stringify(k)}: { DEFAULT: "rgb(var(--subject-${k}) / <alpha-value>)", text: "rgb(var(--subject-${k}-text) / <alpha-value>)", tint: "rgb(var(--subject-${k}-tint) / <alpha-value>)" }`;
  return `/* Student dashboard color code v${TOKENS.version}. ${GENERATED}
 *
 * In the platform's tailwind.config.js:
 *   presets: [require("./tailwind-preset.cjs")]
 * and load colors.css once (it defines the variables these classes read).
 *
 * Gives classes such as bg-brand, text-brand, bg-brand-tint, text-success-text, bg-danger/10,
 * bg-subject-math, bg-subject-physics-tint, text-subject-chemistry-text.
 * For dashboard templates only. Lesson content keeps its own colors and must not use these classes.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
${Object.keys(roles).map(role).join(",\n")},
        subject: {
${Object.keys(subjects).map(subject).join(",\n")}
        }
      }
    }
  }
};
`;
}

const swatch = (hex, name, note, onHex = "#FFFFFF") => {
  const ratio = contrast(hex, onHex);
  const fg = luminance(hex) > 0.4 ? "#0F172A" : "#FFFFFF";
  return `<figure class="sw">
        <div class="chip" style="background:${hex};color:${fg}">${hex}</div>
        <figcaption><b>${esc(name)}</b>${note ? `<span>${esc(note)}</span>` : ""}<small>${ratio}:1 on ${onHex === "#FFFFFF" ? "white" : onHex}</small></figcaption>
      </figure>`;
};

export function renderPalette({ roles, neutrals, subjects } = TOKENS) {
  const roleCards = Object.entries(roles).map(([k, r]) => `<article class="plate">
      <h3>${esc(r.label)} <code>${k}</code></h3>
      <div class="row">${swatch(r.light, "Light", "fills, icons")}${r.text !== r.light ? swatch(r.text, "Text", "small text on white") : ""}${swatch(r.tint, "Tint", "backgrounds", "#0F172A")}${swatch(r.dark, "Dark mode", "", "#0B1222")}</div>
      <p><b>Use:</b> ${esc(r.use)}</p><p><b>Don't:</b> ${esc(r.avoid)}</p>
    </article>`).join("\n    ");
  const neutralRow = Object.entries(neutrals).map(([, n]) => swatch(n.light, n.label, n.tailwind, n.light === "#FFFFFF" || n.light === "#F8FAFC" || n.light === "#F1F5F9" || n.light === "#E2E8F0" ? "#0F172A" : "#FFFFFF")).join("");
  const subjectCards = Object.entries(subjects).map(([k, s]) => `<article class="plate">
      <h3><span class="dot" style="background:${s.color}"></span>${esc(s.label)} <code>subject-${k}</code></h3>
      <div class="row">${swatch(s.color, "Color", "stripe, dot, progress")}${swatch(s.text, "Text", "tag text")}${swatch(s.tint, "Tint", "tag background", "#0F172A")}${swatch(s.dark, "Dark mode", "", "#0B1222")}</div>
      <div class="demo">
        <div class="card"><div class="stripe" style="background:${s.color}"></div><div class="body">
          <span class="tag" style="background:${s.tint};color:${s.text}">${esc(s.label)}</span>
          <b>${esc(s.example)}</b>
          <div class="bar"><i style="background:${s.color}"></i></div>
          <span class="btn">Continue</span>
        </div></div>
      </div>
      <p class="courses">${s.courses.map(c => `<code>${c}</code>`).join(" ")}</p>
    </article>`).join("\n    ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Student Dashboard Color Code v${TOKENS.version}</title>
  <!-- ${GENERATED} -->
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Inter, system-ui, -apple-system, sans-serif; background: #F8FAFC; color: #0F172A; line-height: 1.5; }
    main { max-width: 1120px; margin: 0 auto; padding: 48px 24px 80px; }
    header p { color: #475569; max-width: 60ch; }
    h1 { font-size: 2rem; margin: 0 0 8px; } h2 { margin: 56px 0 4px; font-size: 1.35rem; } h3 { margin: 0 0 14px; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
    h2 + p { margin: 0 0 20px; color: #475569; }
    code { font: 12px ui-monospace, SFMono-Regular, Menlo, monospace; background: #F1F5F9; border-radius: 4px; padding: 1px 5px; color: #334155; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(500px, 1fr)); gap: 16px; }
    .plate { background: #fff; border: 1px solid #E2E8F0; border-radius: 14px; padding: 20px; }
    .plate p { margin: 10px 0 0; font-size: 13px; color: #475569; }
    .row { display: flex; flex-wrap: wrap; gap: 12px; }
    .sw { margin: 0; width: 104px; }
    .chip { height: 64px; border-radius: 10px; border: 1px solid rgb(15 23 42 / 0.08); display: grid; place-items: end start; padding: 6px 8px; font: 600 11px ui-monospace, Menlo, monospace; }
    .sw figcaption { font-size: 12px; margin-top: 6px; display: grid; } .sw span, .sw small { color: #64748B; } .sw small { font-size: 11px; }
    .dot { width: 12px; height: 12px; border-radius: 999px; display: inline-block; }
    .demo { margin-top: 16px; }
    .card { width: 260px; background: #fff; border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden; }
    .stripe { height: 6px; } .body { padding: 14px; display: grid; gap: 8px; justify-items: start; font-size: 14px; }
    .tag { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    .bar { width: 100%; height: 6px; background: #F1F5F9; border-radius: 999px; overflow: hidden; } .bar i { display: block; height: 100%; width: 62%; }
    .btn { background: #4F46E5; color: #fff; font-size: 13px; font-weight: 600; padding: 6px 14px; border-radius: 8px; }
    .courses { line-height: 2; }
    .rules { background: #fff; border: 1px solid #E2E8F0; border-radius: 14px; padding: 8px 24px; }
    .rules li { margin: 10px 0; color: #334155; }
  </style>
</head>
<body>
<main>
  <header>
    <h1>Student Dashboard Color Code <small style="font-size:1rem;color:#64748B">v${TOKENS.version}</small></h1>
    <p>One color for everything clickable, four status colors, eight subject families. Same brand as the website. Full rules: <code>COLOR-CODE.md</code>. Values: <code>design-tokens/colors.json</code>.</p>
  </header>

  <h2>The rules</h2>
  <p>Six rules that keep 50+ programs looking like one product.</p>
  <ol class="rules">
    <li><b>Brand indigo is for anything clickable.</b> Buttons, links and the selected sidebar item look the same in every course.</li>
    <li><b>Status colors have one meaning each.</b> Success = done, warning = due soon, danger = error. Always with an icon or word.</li>
    <li><b>Subject colors only label which course something belongs to.</b> Card stripe, course icon, subject tag, calendar event, progress bar. Never a button.</li>
    <li><b>A new course takes its family's color.</b> Never invent a new one.</li>
    <li><b>Formats (1-on-1, Cohort, On-Demand) get a label, not a color.</b></li>
    <li><b>Color never stands alone.</b> The course name or status word is always next to it.</li>
  </ol>

  <h2>Role colors</h2>
  <p>Shared with the website. Text contrast is checked against WCAG AA (4.5:1).</p>
  <div class="grid">
    ${roleCards}
  </div>

  <h2>Neutrals</h2>
  <p>Slate only. No Tailwind <code>gray-*</code>.</p>
  <div class="plate"><div class="row">${neutralRow}</div></div>

  <h2>Subject families</h2>
  <p>Every program on the site belongs to exactly one family. The sample card shows the only places a subject color appears; the button stays brand.</p>
  <div class="grid">
    ${subjectCards}
  </div>
</main>
</body>
</html>
`;
}

export const OUTPUTS = {
  "colors.css": renderCss,
  "tailwind-preset.cjs": renderPreset,
  "../color-palette.html": renderPalette
};

export function writeTokens() {
  for (const [file, render] of Object.entries(OUTPUTS)) writeFileSync(join(HERE, file), render(), "utf8");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeTokens();
  console.log(`Dashboard color code v${TOKENS.version}: wrote ${Object.keys(OUTPUTS).join(", ")}`);
}
