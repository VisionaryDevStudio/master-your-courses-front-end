/**
 * Reports every color class in the dashboard pages that is not part of the color code,
 * with what should replace it (from "migration" in design-tokens/colors.json).
 *
 *   node student-dashboard/tools/check-colors.mjs                 # phase 1 snapshots
 *   node student-dashboard/tools/check-colors.mjs path/to/a.html  # any HTML or template files
 *   node student-dashboard/tools/check-colors.mjs --strict ...    # exit 1 if anything is off-code (for CI)
 *
 * It reads class names only (bg-blue-600, text-ap-purple-700, hover:bg-red-50 ...), so it works
 * on saved pages and Django templates alike. Lesson content is outside the color code; don't run it on lessons.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOKENS = JSON.parse(readFileSync(join(HERE, "../design-tokens/colors.json"), "utf8"));

// Tailwind families that make up the color code (any shade: lighter/darker steps are hovers and tints).
const ON_CODE_FAMILIES = new Set(["indigo", "emerald", "rose", "amber", ...Object.values(TOKENS.subjects).map(s => s.tailwind)]);
const NEUTRAL = /^(slate-\d+|white|black|transparent|current|inherit)$/;
const TOKEN_CLASS = /^(brand|success|warning|danger|subject)(-|$)/;
const COLOR_CLASS = /(?:^|[\s"'`:])(?:[a-z-]+:)*(?:bg|text|border|ring|from|via|to|fill|stroke|divide|outline|decoration|accent|caret|placeholder)(?:-[trblxy])?-((?:ap-)?[a-z]+(?:-\d{2,3})?)(?:\/\d+)?(?=[\s"'`]|$)/g;
const NOT_COLORS = /^(xs|sm|base|lg|xl|\d?xl|left|right|center|justify|start|end|top|bottom|opacity|clip|none|solid|dashed|dotted|double|collapse|separate|fixed|local|scroll|auto|cover|contain|repeat|no-repeat|origin|padding|content|gradient|ellipsis|wrap|nowrap|balance|pretty|inset|offset|\d+)$|^(opacity|gradient|clip|repeat|origin|offset)-/;

function suggestion(family) {
  const m = TOKENS.migration;
  return m[family] || "review";
}

function scan(file) {
  const text = readFileSync(file, "utf8");
  const off = new Map();
  for (const m of text.matchAll(COLOR_CLASS)) {
    const value = m[1];
    if (NOT_COLORS.test(value) || NEUTRAL.test(value) || TOKEN_CLASS.test(value) || ON_CODE_FAMILIES.has(value.replace(/-\d+$/, ""))) continue;
    if (!/-\d{2,3}$/.test(value) && !/^(ap-)?[a-z]+$/.test(value)) continue;
    const family = value.replace(/-\d+$/, "");
    if (!(family in TOKENS.migration)) continue; // not a color family (e.g. text-ellipsis)
    off.set(value, (off.get(value) || 0) + 1);
  }
  return off;
}

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const inputs = args.filter(a => a !== "--strict");
const files = inputs.length ? inputs : readdirSync(join(HERE, "../old-platform-pages/platform-snapshots")).filter(f => f.endsWith(".html")).map(f => join(HERE, "../old-platform-pages/platform-snapshots", f));

let total = 0;
const byFamily = new Map();
for (const file of files.filter(f => statSync(f).isFile())) {
  const off = scan(file);
  const count = [...off.values()].reduce((a, b) => a + b, 0);
  total += count;
  console.log(`\n${basename(file)}: ${count ? `${count} off-code color uses` : "on code"}`);
  for (const [value, n] of [...off].sort((a, b) => b[1] - a[1])) {
    const family = value.replace(/-\d+$/, "");
    byFamily.set(family, (byFamily.get(family) || 0) + n);
    console.log(`  ${String(n).padStart(4)}  ${value.padEnd(16)} -> ${suggestion(family)}`);
  }
}

console.log(`\nTotal: ${total} off-code color uses in ${files.length} file(s).`);
if (byFamily.size) {
  console.log("By color family:");
  for (const [family, n] of [...byFamily].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${family.padEnd(10)} -> ${suggestion(family)}`);
}
if (strict && total) process.exit(1);
