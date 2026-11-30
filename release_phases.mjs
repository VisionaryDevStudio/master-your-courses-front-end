/*
 * Release phases: one rule for every page, used by the sitemap, the page templates and the menus.
 *  Phase 1: what families can use now: live pages, course and 1-on-1 program pages (full or
 *           advisor, see advisor_course_pages.mjs; MCAT/DAT and medical/dental admissions are Phase 3),
 *           the overview pages, and the legal and contact utility pages that live buttons depend on.
 *  Phase 2: the per-format pages (1-on-1 / cohort / on-demand) of AP courses not launched in full.
 *  Phase 3: everything else (mentors, how it works, free resources, format pages of SAT/ACT,
 *           competitions and MCAT/DAT, tutoring, research, books, pricing, ...).
 * The phase switcher hides anything tagged data-phase="N" while a lower phase is selected.
 */
import { FULL_COURSES, coursePagePhase } from "./advisor_course_pages.mjs";

const PHASE_1_PATHS = new Set([
  "index.html",
  "sitemap.html",
  "programs/index.html",
  "about.html",
  "results.html",
  "faq.html",
  "contact.html",
  "careers.html",
  "login.html",
  "signup.html",
  "privacy.html",
  "terms.html",
  "refund-policy.html",
  "cookies.html",
  "social.html",
  "whatsapp.html",
  "book-consultation.html"
]);

/** Phase of a site path such as "programs/ap-chemistry.html" (prefixes, query and hash are ignored). */
export function releasePhaseForPath(href) {
  const path = String(href).replace(/^(\.\.\/|\.\/|\/)+/, "").split(/[?#]/)[0];
  const coursePhase = coursePagePhase(path); // course, 1-on-1 program and overview pages (phase set per track)
  if (coursePhase) return coursePhase;
  if (PHASE_1_PATHS.has(path) || [...FULL_COURSES].some(key => path.startsWith(`programs/${key}`))) return 1;
  if (path.startsWith("programs/ap-")) return 2;
  return 3;
}

/** ` data-phase="N"` for links to later-phase pages, or "" for Phase 1 pages. */
export function phaseAttr(href) {
  const phase = releasePhaseForPath(href);
  return phase > 1 ? ` data-phase="${phase}"` : "";
}
