/*
 * Course list: every course and 1-on-1 program, its track and its release phase.
 * Plain data (no page rendering), so the shared page shell, the booking pop-up and the
 * course pages can all use it. Launch a course in full by adding its key to FULL_COURSES.
 */
import { AP_COURSES_CATALOG } from "./ap_courses_catalog.mjs";
import { SAT_ACT_EXAMS_CATALOG } from "./sat_act_catalog.mjs";
import { COMPETITION_EXAMS_CATALOG } from "./competition_catalog.mjs";
import { MCAT_DAT_EXAMS_CATALOG } from "./mcat_dat_catalog.mjs";

/** Courses with their own full page (plans, checkout or trial). */
export const FULL_COURSES = new Set(["ap-biology"]);

export const COURSE_TRACKS = Object.freeze({
  ap: {
    label: "AP Prep",
    overviewPath: "programs/ap-prep.html",
    overviewTitle: "AP Courses",
    overviewIntro: "Choose a course to see what it covers and the three ways your student can learn it."
  },
  "sat-act": {
    label: "SAT, PSAT & ACT",
    overviewPath: "programs/sat-act-prep.html",
    overviewTitle: "Digital SAT, PSAT & ACT Prep",
    overviewIntro: "Choose an exam to see what it covers and the three ways your student can prepare."
  },
  competition: {
    label: "Competition Prep",
    overviewPath: "programs/competition-prep.html",
    overviewTitle: "Math, Science & Computing Competitions",
    overviewIntro: "Choose a contest to see what it covers and the three ways your student can train for it."
  },
  "mcat-dat": {
    phase: 3,
    label: "MCAT & DAT Prep",
    overviewPath: "programs/mcat-dat-prep.html",
    overviewTitle: "MCAT & DAT Prep",
    overviewIntro: "Choose an exam to see what it covers and the three ways to prepare."
  },
  tutoring: {
    label: "Course & IB Tutoring",
    overviewPath: "programs/course-tutoring.html",
    overviewTitle: "Course & IB Diploma Tutoring",
    overviewIntro: "Private 1-on-1 tutoring matched to your student’s own class and syllabus. Choose a level to learn more."
  },
  "research-admissions": {
    label: "Research & Admissions",
    overviewPath: "programs/research-admissions.html",
    overviewTitle: "STEM Research & Admissions Mentorship",
    overviewIntro: "1-on-1 mentorship for research projects, science fairs, summer programs and applications. Choose a program to learn more."
  }
});

/** 1-on-1 only programs: same request pop-up, without the format question. Copy comes from the sitemap page entry. */
export const ONE_ON_ONE_SERVICES = Object.freeze([
  { key: "high-school-tutoring", track: "tutoring", path: "programs/high-school-tutoring.html", name: "High School Tutoring", group: "Tutoring" },
  { key: "ib-diploma-prep", track: "tutoring", path: "programs/ib-diploma-prep.html", name: "IB Diploma Tutoring", group: "Tutoring" },
  { key: "university-tutoring", track: "tutoring", path: "programs/university-tutoring.html", name: "University STEM Tutoring", group: "Tutoring" },
  { key: "stem-research-mentorship", track: "research-admissions", path: "programs/stem-research-mentorship.html", name: "Research Mentorship", group: "Research" },
  { key: "science-fair-isef-mentorship", track: "research-admissions", path: "programs/science-fair-isef-mentorship.html", name: "Science Fair Mentorship", group: "Research" },
  { key: "early-admissions-summer-programs", track: "research-admissions", path: "programs/early-admissions-summer-programs.html", name: "Grades 8–11 Roadmap & Summer Programs", group: "Admissions" },
  { key: "college-admissions-counseling", track: "research-admissions", path: "programs/college-admissions-counseling.html", name: "College Admissions Advising", group: "Admissions" },
  { key: "medical-dental-admissions", track: "research-admissions", path: "programs/medical-dental-admissions.html", name: "Medical & Dental Admissions", group: "Admissions", phase: 3 }
]);
export const SERVICE_BY_PATH = new Map(ONE_ON_ONE_SERVICES.map(c => [c.path, c]));
export const isOneOnOneServicePath = path => SERVICE_BY_PATH.has(path);

/** Release phase of a course or service page (1 unless its track or entry says otherwise). */
export function coursePagePhase(path) {
  const item = ALL_COURSES.find(c => c.path === path) || SERVICE_BY_PATH.get(path);
  if (item) return item.phase || COURSE_TRACKS[item.track].phase || 1;
  const trackId = Object.keys(COURSE_TRACKS).find(id => COURSE_TRACKS[id].overviewPath === path);
  return trackId ? COURSE_TRACKS[trackId].phase || 1 : 0;
}

export const SHORT_NAMES = { sat: "the Digital SAT", act: "the ACT", psat: "the PSAT", mcat: "the MCAT", dat: "the DAT" };
const H1_NAMES = { sat: "Digital SAT Prep", act: "ACT Prep", psat: "PSAT & National Merit Prep", mcat: "MCAT Prep", dat: "DAT Prep" };

export const noDash = text => String(text).replace(/\s*—\s*/g, ", ");
export const sentence = text => {
  const t = noDash(text).trim();
  return t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? "" : ".");
};

/** Every course with a course-level page, in menu order. */
export const ALL_COURSES = Object.freeze([
  ...AP_COURSES_CATALOG.map(c => ({
    key: c.slug,
    track: "ap",
    path: `programs/${c.slug}.html`,
    name: c.subject,
    shortName: c.subject,
    h1: c.title,
    subtitle: c.subtitle,
    units: c.unitsScope,
    focus: c.examFocus,
    group: c.hubGroup
  })),
  ...SAT_ACT_EXAMS_CATALOG.map(e => ({
    key: e.slug,
    track: "sat-act",
    path: `programs/${e.hubFile}`,
    name: H1_NAMES[e.slug].replace(/ Prep$/, ""),
    shortName: SHORT_NAMES[e.slug],
    h1: H1_NAMES[e.slug],
    subtitle: e.subtitle,
    units: e.unitsScope,
    focus: e.examFocus,
    group: "Digital SAT, PSAT & ACT"
  })),
  ...COMPETITION_EXAMS_CATALOG.map(e => ({
    key: e.slug,
    track: "competition",
    path: `programs/${e.hubFile}`,
    name: e.shortLabel || e.subject,
    shortName: e.shortLabel || e.subject,
    h1: noDash(e.title),
    subtitle: e.subtitle,
    units: e.unitsScope,
    focus: e.examFocus,
    group: e.categoryGroup.replace(/^Competition Prep — /, "")
  })),
  ...MCAT_DAT_EXAMS_CATALOG.map(e => ({
    key: e.slug,
    track: "mcat-dat",
    path: `programs/${e.hubFile}`,
    name: e.shortLabel,
    shortName: SHORT_NAMES[e.slug],
    h1: H1_NAMES[e.slug],
    subtitle: e.subtitle,
    units: e.unitsScope,
    focus: e.examFocus,
    group: "MCAT & DAT"
  }))
]);

export const ADVISOR_COURSES = Object.freeze(ALL_COURSES.filter(c => !FULL_COURSES.has(c.key)));
export const ADVISOR_BY_PATH = new Map(ADVISOR_COURSES.map(c => [c.path, c]));
export const OVERVIEW_BY_PATH = new Map(Object.entries(COURSE_TRACKS).map(([id, t]) => [t.overviewPath, id]));

export const isAdvisorCoursePath = path => ADVISOR_BY_PATH.has(path);
export const isTrackOverviewPath = path => OVERVIEW_BY_PATH.has(path);
