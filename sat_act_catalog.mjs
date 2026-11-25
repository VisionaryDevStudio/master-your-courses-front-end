const FORMATS_EXAM = ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"];

export const SAT_ACT_EXAMS_CATALOG = Object.freeze([
  {
    slug: "sat",
    hubFile: "sat-prep.html",
    subject: "Digital SAT",
    title: "Digital SAT Prep",
    subtitle: "Diagnostic-driven preparation across adaptive Reading & Writing and Desmos-integrated Math—engineered to push ambitious students past 1500–1580+.",
    unitsScope: "Reading & Writing (Craft & Structure, Information & Ideas, Standard English Conventions, Expression of Ideas) and Math (Algebra, Advanced Math, Problem-Solving/Data & Geometry/Trig)",
    examFocus: "Two-stage adaptive Digital SAT modules where Module 1 accuracy unlocks the 1500+ hard Module 2 ceiling",
    planned: [
      "Side-by-side comparison of 1-on-1 SAT Mentorship, Live SAT Group Cohort, and On-Demand SAT Practice Course",
      "Adaptive Module 1 → Module 2 scoring breakdown, Desmos graphing shortcuts & error-log methodology",
      "Verified 1500+ student score progressions and specialist SAT mentors"
    ]
  },
  {
    slug: "act",
    hubFile: "act-prep.html",
    subject: "ACT Prep",
    title: "ACT Prep — English, Math, Reading & Science",
    subtitle: "High-efficiency content mastery and timing discipline across English, Math, Reading, and Science reasoning for 34–36 composite targets.",
    unitsScope: "ACT English (rhetorical skills & grammar), ACT Math (through precalculus, matrices & trig), ACT Reading, and optional/stem ACT Science data & conflicting-viewpoints passages",
    examFocus: "Strict per-question pacing, updated ACT core vs. STEM score reporting, and rapid experimental graph/table synthesis",
    planned: [
      "Side-by-side comparison of 1-on-1 ACT Mentorship, Live ACT Group Cohort, and On-Demand ACT Practice Course",
      "Updated ACT format breakdown (digital vs. paper options, Science STEM score strategy & section timing)",
      "Diagnostic score gap mapping toward 34–36 composite milestones"
    ]
  },
  {
    slug: "psat",
    hubFile: "psat-national-merit.html",
    subject: "PSAT & National Merit",
    title: "PSAT / NMSQT & National Merit Prep",
    subtitle: "Selection Index optimization across Digital PSAT Reading & Writing and Math to clear state Semifinalist cutoffs and unlock major merit scholarships.",
    unitsScope: "Digital PSAT/NMSQT Reading & Writing (double-weighted in the Selection Index: 2 × R&W + Math) and adaptive PSAT Math",
    examFocus: "Clearing 212–224+ state Selection Index cutoffs in October of 11th grade while simultaneously building a 1520+ Digital SAT foundation",
    planned: [
      "Side-by-side comparison of 1-on-1 PSAT Mentorship, Live National Merit Cohort, and On-Demand PSAT Practice Course",
      "How the National Merit Selection Index weights Reading & Writing 2× vs. Math + state-by-state cutoff benchmarks",
      "Combined Summer/Fall PSAT + Digital SAT two-for-one preparation timeline"
    ]
  }
]);

export const SAT_ACT_HUB_BY_SLUG = Object.freeze(
  Object.fromEntries(SAT_ACT_EXAMS_CATALOG.map(exam => [exam.slug, exam]))
);

export const SAT_ACT_BREADCRUMB_HUB_URLS = Object.freeze({
  "SAT, PSAT & ACT": "programs/sat-act-prep.html",
  "SAT & ACT Prep": "programs/sat-act-prep.html",
  ...Object.fromEntries(SAT_ACT_EXAMS_CATALOG.map(exam => [exam.subject, `programs/${exam.hubFile}`]))
});

export function buildSatActHubAndDeliveryPages() {
  const trackOverview = {
    path: "programs/sat-act-prep.html",
    phase: 2,
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "SAT, PSAT & ACT"],
    title: "Digital SAT, PSAT / National Merit & ACT Prep Overview",
    subtitle: "Compare the Digital SAT vs. ACT, map out your 10th–11th grade PSAT / National Merit timeline, and choose the right learning format for your target test date.",
    formats: FORMATS_EXAM,
    planned: [
      "Digital SAT vs. ACT side-by-side comparison: adaptive modules vs. fast section pacing & STEM Science",
      "9th–12th grade testing calendar including how 11th-grade PSAT/NMSQT unlocks National Merit scholarships",
      "Direct paths into Digital SAT, ACT, and PSAT Comparison Hubs across 1-on-1, Live Cohort & Practice Courses"
    ]
  };

  const examHubs = SAT_ACT_EXAMS_CATALOG.map(exam => ({
    path: `programs/${exam.hubFile}`,
    phase: 2,
    group: "SAT, PSAT & ACT — Exam Hubs",
    breadcrumb: ["Programs", "SAT, PSAT & ACT", exam.subject],
    title: exam.title,
    subtitle: exam.subtitle,
    formats: FORMATS_EXAM,
    examSlug: exam.slug,
    examHubFile: exam.hubFile,
    examSubject: exam.subject,
    isExamComparisonHub: true,
    planned: exam.planned
  }));

  const deliveryPages = SAT_ACT_EXAMS_CATALOG.flatMap(exam => [
    {
      path: `programs/${exam.slug}-1-on-1.html`,
      phase: 2,
      group: "SAT, PSAT & ACT — Dedicated Formats",
      breadcrumb: ["Programs", "SAT, PSAT & ACT", exam.subject, "1-on-1 Mentorship"],
      title: `1-on-1 ${exam.subject === "ACT Prep" ? "ACT" : exam.subject} Mentorship`,
      subtitle: `Private diagnostic-driven coaching for ${exam.subject} customized to your baseline score, error patterns, and target test date.`,
      formats: ["1-on-1 Mentorship"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "1-on-1",
      planned: [
        `Baseline diagnostic & custom countdown study plan across ${exam.unitsScope}`,
        `1-on-1 strategy & error-log reviews focused on ${exam.examFocus}`,
        "Weekly timed mock analytics, between-session Q&A, and parent progress updates"
      ]
    },
    {
      path: `programs/${exam.slug}-cohort.html`,
      phase: 2,
      group: "SAT, PSAT & ACT — Dedicated Formats",
      breadcrumb: ["Programs", "SAT, PSAT & ACT", exam.subject, "Live Group Cohort"],
      title: `Live ${exam.subject === "ACT Prep" ? "ACT" : exam.subject} Group Cohort`,
      subtitle: `Structured weekly small-group live classes for ${exam.subject} covering high-yield strategies, timed drills, and proctored mock exams.`,
      formats: ["Live Group Cohort"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "cohort",
      planned: [
        `Structured cohort curriculum covering ${exam.unitsScope}`,
        `Live interactive strategy workshops & pacing drills for ${exam.examFocus}`,
        "Upcoming test-date cohort schedules, recorded replays, and full-length mock review clinics"
      ]
    },
    {
      path: `programs/${exam.slug}-practice-course.html`,
      phase: 2,
      group: "SAT, PSAT & ACT — Dedicated Formats",
      breadcrumb: ["Programs", "SAT, PSAT & ACT", exam.subject, "Practice Course"],
      title: `On-Demand ${exam.subject === "ACT Prep" ? "ACT" : exam.subject} Practice Course`,
      subtitle: `24/7 self-paced question banks, skill walkthroughs, and realistic timed practice tests for ${exam.subject}.`,
      formats: ["On-Demand Practice Course"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "practice-course",
      planned: [
        `Skill-tagged drill banks & concept breakdowns across ${exam.unitsScope}`,
        `Realistic timed practice modules & step-by-step explanations modeled on ${exam.examFocus}`,
        "Instant self-serve access and real-time section score tracking"
      ]
    }
  ]);

  return { trackOverview, examHubs, deliveryPages };
}
