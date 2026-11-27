/**
 * Shared review-platform marks (Google, Trustpilot, Facebook) for the Results, About and Contact pages.
 *
 * Review platforms are shown as plain, non-clickable labels for now (decision 2026-11-26):
 * the reviews and their sources are named, but the pages do not send visitors to the
 * external profiles. Keep these as <span>s, not links, until that decision changes.
 */

export function renderPlatformIcon(platform, sizeClass = "w-3.5 h-3.5") {
  if (platform === "google") {
    return `<svg aria-hidden="true" class="${sizeClass} shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.88c2.27-2.09 3.54-5.17 3.54-8.8Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-2.98c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.31A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.58.38-2.31V6.6H1.29A11.99 11.99 0 0 0 0 12c0 1.93.46 3.77 1.29 5.4l3.99-3.09Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l3.99 3.09c.95-2.85 3.6-4.94 6.72-4.94Z"/></svg>`;
  }
  if (platform === "trustpilot") {
    return `<svg aria-hidden="true" class="${sizeClass} shrink-0 text-[#00b67a]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.75 14.95 8.8l7.55.62-5.75 4.95 1.75 7.38L12 17.8l-6.5 3.95 1.75-7.38L1.5 9.42l7.55-.62L12 1.75Z"/></svg>`;
  }
  return `<svg aria-hidden="true" class="${sizeClass} shrink-0 text-[#1877F2] dark:text-[#60a5fa]" viewBox="0 0 24 24" fill="currentColor"><path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z"/></svg>`;
}

export const REVIEW_PLATFORMS = Object.freeze([
  { id: "google", label: "Google" },
  { id: "trustpilot", label: "Trustpilot" },
  { id: "facebook", label: "Facebook" }
]);

/** Plain (non-clickable) logo + name labels for the three review platforms. */
export function renderPlatformLabels({ itemClass = "", iconClass } = {}) {
  return REVIEW_PLATFORMS.map(
    ({ id, label }) => `<span class="inline-flex items-center gap-1.5 ${itemClass}">${renderPlatformIcon(id, iconClass)}<span>${label}</span></span>`
  ).join("");
}
