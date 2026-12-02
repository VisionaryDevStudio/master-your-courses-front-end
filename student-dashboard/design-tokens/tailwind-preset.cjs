/* Student dashboard color code v1.0.0. Generated from colors.json by build-tokens.mjs. Do not edit by hand.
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
      "brand": { DEFAULT: "rgb(var(--color-brand) / <alpha-value>)", text: "rgb(var(--color-brand-text) / <alpha-value>)", tint: "rgb(var(--color-brand-tint) / <alpha-value>)" },
      "success": { DEFAULT: "rgb(var(--color-success) / <alpha-value>)", text: "rgb(var(--color-success-text) / <alpha-value>)", tint: "rgb(var(--color-success-tint) / <alpha-value>)" },
      "warning": { DEFAULT: "rgb(var(--color-warning) / <alpha-value>)", text: "rgb(var(--color-warning-text) / <alpha-value>)", tint: "rgb(var(--color-warning-tint) / <alpha-value>)" },
      "danger": { DEFAULT: "rgb(var(--color-danger) / <alpha-value>)", text: "rgb(var(--color-danger-text) / <alpha-value>)", tint: "rgb(var(--color-danger-tint) / <alpha-value>)" },
        subject: {
        "math": { DEFAULT: "rgb(var(--subject-math) / <alpha-value>)", text: "rgb(var(--subject-math-text) / <alpha-value>)", tint: "rgb(var(--subject-math-tint) / <alpha-value>)" },
        "physics": { DEFAULT: "rgb(var(--subject-physics) / <alpha-value>)", text: "rgb(var(--subject-physics-text) / <alpha-value>)", tint: "rgb(var(--subject-physics-tint) / <alpha-value>)" },
        "chemistry": { DEFAULT: "rgb(var(--subject-chemistry) / <alpha-value>)", text: "rgb(var(--subject-chemistry-text) / <alpha-value>)", tint: "rgb(var(--subject-chemistry-tint) / <alpha-value>)" },
        "biology": { DEFAULT: "rgb(var(--subject-biology) / <alpha-value>)", text: "rgb(var(--subject-biology-text) / <alpha-value>)", tint: "rgb(var(--subject-biology-tint) / <alpha-value>)" },
        "computer-science": { DEFAULT: "rgb(var(--subject-computer-science) / <alpha-value>)", text: "rgb(var(--subject-computer-science-text) / <alpha-value>)", tint: "rgb(var(--subject-computer-science-tint) / <alpha-value>)" },
        "humanities": { DEFAULT: "rgb(var(--subject-humanities) / <alpha-value>)", text: "rgb(var(--subject-humanities-text) / <alpha-value>)", tint: "rgb(var(--subject-humanities-tint) / <alpha-value>)" },
        "test-prep": { DEFAULT: "rgb(var(--subject-test-prep) / <alpha-value>)", text: "rgb(var(--subject-test-prep-text) / <alpha-value>)", tint: "rgb(var(--subject-test-prep-tint) / <alpha-value>)" },
        "general": { DEFAULT: "rgb(var(--subject-general) / <alpha-value>)", text: "rgb(var(--subject-general-text) / <alpha-value>)", tint: "rgb(var(--subject-general-tint) / <alpha-value>)" }
        }
      }
    }
  }
};
