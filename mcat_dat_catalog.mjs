const FORMATS_EXAM = ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"];

export const MCAT_DAT_EXAMS_CATALOG = Object.freeze([
  {
    slug: "mcat",
    hubFile: "mcat-prep.html",
    subject: "MCAT Prep",
    shortLabel: "MCAT",
    title: "MCAT Prep — Full 4-Section Mastery",
    subtitle: "Concept-first science review, experimental passage dissection, and CARS reasoning across Chem/Phys, CARS, Bio/Biochem, and Psych/Soc—engineered for 515–522+ targets.",
    unitsScope: "Chemical & Physical Foundations (general/organic chemistry, physics, biochemistry), Critical Analysis & Reasoning Skills (CARS), Biological & Biochemical Foundations, and Psychological, Social & Biological Foundations",
    examFocus: "7.5-hour AAMC passage-based experimental data interpretation, CARS timing discipline, and full-length endurance toward 515–522+ composite scores",
    planned: [
      "Side-by-side comparison of 1-on-1 MCAT Mentorship, Live MCAT Group Cohort, and On-Demand MCAT Practice Course",
      "AAMC-calibrated experimental passage dissection, figure/blot reasoning, and non-gimmicky CARS logic",
      "3-month summer intensive vs. 6-month semester study schedules built around classes, research & clinical hours"
    ]
  },
  {
    slug: "dat",
    hubFile: "dat-prep.html",
    subject: "DAT Prep",
    shortLabel: "DAT",
    title: "DAT Prep — Dental Admission Test",
    subtitle: "Comprehensive preparation across Survey of Natural Sciences, Perceptual Ability (PAT), Reading Comprehension, and Quantitative Reasoning guided by dental and science faculty.",
    unitsScope: "Survey of Natural Sciences (Biology, General Chemistry & Organic Chemistry), 6-subtest Perceptual Ability Test (PAT: apertures, view recognition, angle ranking, hole punching, cube counting & pattern folding), Reading Comprehension, and Quantitative Reasoning",
    examFocus: "high-accuracy Total Science & Academic Average mastery paired with daily timed 60-minute PAT spatial visualization fluency",
    planned: [
      "Side-by-side comparison of 1-on-1 DAT Mentorship, Live DAT Group Cohort, and On-Demand DAT Practice Course",
      "High-yield Biology, General Chemistry & Organic Chemistry synthesis led by DMD and graduate science faculty",
      "Systematic 3D spatial strategies across all 6 PAT question types plus Quantitative Reasoning speed drills"
    ]
  }
]);

export const MCAT_DAT_HUB_BY_SLUG = Object.freeze(
  Object.fromEntries(MCAT_DAT_EXAMS_CATALOG.map(exam => [exam.slug, exam]))
);

export const MCAT_DAT_BREADCRUMB_HUB_URLS = Object.freeze({
  "MCAT & DAT Prep": "programs/mcat-dat-prep.html",
  ...Object.fromEntries(MCAT_DAT_EXAMS_CATALOG.map(exam => [exam.subject, `programs/${exam.hubFile}`]))
});

export function buildMcatDatHubAndDeliveryPages() {
  const trackOverview = {
    path: "programs/mcat-dat-prep.html",
    phase: 2,
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "MCAT & DAT Prep"],
    title: "MCAT & DAT Pre-Health Prep Overview",
    subtitle: "First-principles pre-med and pre-dental exam preparation led by doctors, dental faculty, and university science researchers—compare timelines and choose the format built for your target test date.",
    formats: FORMATS_EXAM,
    planned: [
      "Complete prerequisite & testing timeline roadmap for the MCAT (472–528) and DAT (Academic Average, Total Science & PAT)",
      "How 1-on-1 Pre-Health Mentorship, Live Group Cohorts, and On-Demand Practice Courses fit summer intensives vs. academic semesters",
      "Direct paths into the MCAT and DAT Comparison Hubs with baseline diagnostic score planning"
    ]
  };

  const examHubs = MCAT_DAT_EXAMS_CATALOG.map(exam => ({
    path: `programs/${exam.hubFile}`,
    phase: 2,
    group: "MCAT & DAT Prep — Exam Hubs",
    breadcrumb: ["Programs", "MCAT & DAT Prep", exam.subject],
    title: exam.title,
    subtitle: exam.subtitle,
    formats: FORMATS_EXAM,
    examSlug: exam.slug,
    examHubFile: exam.hubFile,
    examSubject: exam.subject,
    isExamComparisonHub: true,
    planned: exam.planned
  }));

  const deliveryPages = MCAT_DAT_EXAMS_CATALOG.flatMap(exam => [
    {
      path: `programs/${exam.slug}-1-on-1.html`,
      phase: 2,
      group: "MCAT & DAT Prep — Dedicated Formats",
      breadcrumb: ["Programs", "MCAT & DAT Prep", exam.subject, "1-on-1 Mentorship"],
      title: `1-on-1 ${exam.shortLabel} Mentorship`,
      subtitle: `Private diagnostic-driven coaching for ${exam.subject} customized to your baseline score, undergraduate schedule, and target medical or dental school tier.`,
      formats: ["1-on-1 Mentorship"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "1-on-1",
      planned: [
        `Custom week-by-week ${exam.shortLabel} study calendar across ${exam.unitsScope}`,
        `Deep 1-on-1 full-length mock reviews & passage/timing diagnostics focused on ${exam.examFocus}`,
        "Direct mentorship from experienced medical, dental, and graduate science faculty with between-session Q&A"
      ]
    },
    {
      path: `programs/${exam.slug}-cohort.html`,
      phase: 2,
      group: "MCAT & DAT Prep — Dedicated Formats",
      breadcrumb: ["Programs", "MCAT & DAT Prep", exam.subject, "Live Group Cohort"],
      title: `Live ${exam.shortLabel} Group Cohort`,
      subtitle: `Structured weekly small-group live classes for ${exam.subject} covering high-yield science foundations, strategy workshops, and timed full-length checkpoints.`,
      formats: ["Live Group Cohort"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "cohort",
      planned: [
        `Structured cohort syllabus covering ${exam.unitsScope}`,
        `Live interactive passage/spatial workshops & pacing clinics targeting ${exam.examFocus}`,
        "Spring, Summer & Fall cohort schedules, recorded class replays, and proctored full-length checkpoints"
      ]
    },
    {
      path: `programs/${exam.slug}-practice-course.html`,
      phase: 2,
      group: "MCAT & DAT Prep — Dedicated Formats",
      breadcrumb: ["Programs", "MCAT & DAT Prep", exam.subject, "Practice Course"],
      title: `On-Demand ${exam.shortLabel} Practice Course`,
      subtitle: `24/7 self-paced passage & discrete question banks, concept breakdowns, and realistic timed practice exams for ${exam.subject}.`,
      formats: ["On-Demand Practice Course"],
      examSlug: exam.slug,
      examHubFile: exam.hubFile,
      examSubject: exam.subject,
      examMode: "practice-course",
      planned: [
        `Topic-tagged passage, discrete & spatial drill banks across ${exam.unitsScope}`,
        `Full-length timed mock exams & first-principles explanations modeled on ${exam.examFocus}`,
        "Instant self-serve enrollment with section-by-section mastery analytics"
      ]
    }
  ]);

  return { trackOverview, examHubs, deliveryPages };
}
