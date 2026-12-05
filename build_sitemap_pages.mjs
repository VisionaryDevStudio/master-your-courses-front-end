import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { renderProgramsDirectoryPage } from "./programs_directory_page.mjs";
import { renderResultsPage } from "./results_page.mjs";
import { renderAboutPage } from "./about_page.mjs";
import { renderContactPage } from "./contact_page.mjs";
import { renderCareersPage } from "./careers_page.mjs";
import { renderFaqPage } from "./faq_page.mjs";
import {
  renderApBiologyHubPage,
  renderApBiologyCohortPage,
  renderApBiologyOneOnOnePage,
  renderApBiologyProgramPage,
  renderApBiologyPracticeCoursePage,
  isApBiologyProgramPage,
  AP_BIO_PROGRAM_ROUTES
} from "./ap_biology_pages.mjs";
import { renderLoginPage, renderSignupPage } from "./auth_pages.mjs";
import { AP_HUB_BY_SLUG, buildApHubAndDeliveryPages, getApPracticeCoursePhase } from "./ap_courses_catalog.mjs";
import { releasePhaseForPath, phaseAttr } from "./release_phases.mjs";
import { renderConsultationFlow } from "./consultation_flow.mjs";
import { syncAccountBlocks } from "./account_menu.mjs";
import { syncBasketBlocks } from "./basket.mjs";
import { renderBasketPage } from "./basket_page.mjs";
import { addSwitcherToDashboardBuild } from "./student-dashboard/react-app/switcher.mjs";
import { writeTokens as writeDashboardColorTokens } from "./student-dashboard/design-tokens/build-tokens.mjs";
import { outputFile, publicPath, rewriteForCleanUrls } from "./clean_urls.mjs";
import { isLegalPath, renderLegalPage, REFUND_REDIRECT_PATH, renderRefundRedirectPage } from "./legal_pages.mjs";
import { isAdvisorCoursePath, isTrackOverviewPath, isOneOnOneServicePath, coursePagePhase, renderAdvisorCoursePage, renderTrackOverviewPage, renderOneOnOneServicePage } from "./advisor_course_pages.mjs";
import { buildSatActHubAndDeliveryPages } from "./sat_act_catalog.mjs";
import { buildCompetitionHubAndDeliveryPages } from "./competition_catalog.mjs";
import { buildMcatDatHubAndDeliveryPages } from "./mcat_dat_catalog.mjs";
import { BREADCRUMB_HUB_URLS, buildBreadcrumbSchema, toCanonicalUrl } from "./seo_schemas.mjs";

const {
  trackOverview: satActTrackOverview,
  examHubs: satActExamHubs,
  deliveryPages: satActDeliveryPages
} = buildSatActHubAndDeliveryPages();

const {
  trackOverview: competitionTrackOverview,
  examHubs: competitionExamHubs,
  deliveryPages: competitionDeliveryPages
} = buildCompetitionHubAndDeliveryPages();

const {
  trackOverview: mcatDatTrackOverview,
  examHubs: mcatDatExamHubs,
  deliveryPages: mcatDatDeliveryPages
} = buildMcatDatHubAndDeliveryPages();

const rootDir = dirname(fileURLToPath(import.meta.url));

const FORMATS_EXAM = ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"];
const FORMATS_TUTORING = ["1-on-1 Mentorship"];

export const SITEMAP_PAGES = [
  // Hub & Track Overviews
  {
    path: "programs/index.html",
    status: "live",
    group: "Programs Hub",
    breadcrumb: ["Programs"],
    title: "All Programs Directory",
    subtitle: "Explore all 22 AP courses, Digital SAT & ACT prep, 12 Math/Science/CS Olympiads, MCAT & DAT prep, and 1-on-1 course tutoring.",
    formats: FORMATS_EXAM,
    planned: [
      "Interactive filter by goal track, course/exam keyword, and learning format",
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohorts, and On-Demand Practice Courses",
      "Direct links to all 22 AP courses, Digital SAT & ACT, 12 Olympiad tracks, MCAT & DAT, and Course Tutoring"
    ]
  },
  {
    path: "programs/ap-prep.html",
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "AP Prep"],
    title: "AP Prep Overview",
    subtitle: "First-principles preparation across 22 high-demand AP courses in Sciences, Math, Computer Science, Economics, English, and History.",
    formats: FORMATS_EXAM,
    planned: [
      "Complete 22-course AP directory grouped by subject family",
      "How 1-on-1 Mentorship, Live Group Cohorts, and On-Demand Practice Courses work for AP 5s",
      "Fall/Winter full-year mastery vs. Spring AP Exam review intensives"
    ]
  },
  satActTrackOverview,
  competitionTrackOverview,
  mcatDatTrackOverview,
  {
    path: "programs/course-tutoring.html",
    phase: 2,
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "Course & IB Tutoring"],
    title: "Course & IB Diploma Tutoring Overview",
    subtitle: "Private 1-on-1 mentorship matched directly to your student’s exact High School Honors, IB Diploma (HL & SL), or University STEM syllabus.",
    formats: FORMATS_TUTORING,
    planned: [
      "How syllabus-matched 1-on-1 mentorship turns Cs and Bs into confident As",
      "High School & Honors, IB Diploma (HL & SL), and University / Pre-Med STEM tracks",
      "Between-session Q&A support and weekly parent progress visibility"
    ]
  },
  {
    path: "programs/research-admissions.html",
    phase: 2,
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "Research & Admissions"],
    title: "STEM Research & Selective Admissions Overview",
    subtitle: "1-on-1 mentorship with PhD researchers, MD/DMD faculty, and senior advisors—across independent research papers, Regeneron STS / ISEF science fairs, summer programs, selective undergraduate admissions, and medical/dental school advising.",
    formats: FORMATS_TUTORING,
    planned: [
      "Side-by-side guide to our 2 Research tracks (Paper Publication vs. ISEF/STS) and 3 Admissions tracks (Grades 8–11, Undergrad, and BS/MD & Med/Dental)",
      "1-on-1 mentor matching across AI/CS, Math, Physics, Chemistry, Biology, Medicine, Dentistry & Economics",
      "Multi-year timelines connecting coursework, Olympiads, summer research, and university or medical/dental applications"
    ]
  },

  // Learning Format Hubs (3)
  {
    path: "programs/1-on-1-mentorship.html",
    group: "Learning Format Hubs",
    breadcrumb: ["Programs", "1-on-1 Mentorship"],
    title: "1-on-1 Private Mentorship",
    subtitle: "Bespoke diagnostic pacing, custom problem sets, and deliberate mentor matching across APs, the Digital SAT, Olympiads, and university STEM.",
    formats: ["1-on-1 Mentorship"],
    planned: [
      "How 1-on-1 diagnostic mapping, custom weekly pacing, and between-session Q&A work",
      "Mentor matching criteria & rematch guarantee",
      "1-on-1 Academic Consultation to map out your student’s custom roadmap"
    ]
  },
  {
    path: "programs/live-cohorts.html",
    group: "Learning Format Hubs",
    breadcrumb: ["Programs", "Live Group Cohorts"],
    title: "Live Group Cohorts & Exam Bootcamps",
    subtitle: "Small, interactive weekly cohorts led by top instructors—combining structured pacing, peer momentum, and proctored mock exams.",
    formats: ["Live Group Cohort"],
    planned: [
      "Upcoming Fall, Winter & Spring AP, Digital SAT, and AMC/F=ma cohort schedules",
      "Live class format, seat caps, session recordings & weekly homework review",
      "Cohort enrollment & placement check"
    ]
  },
  {
    path: "programs/practice-courses.html",
    group: "Learning Format Hubs",
    breadcrumb: ["Programs", "On-Demand Practice Courses"],
    title: "On-Demand Practice Courses",
    subtitle: "Self-serve, exam-calibrated problem banks, concise concept breakdowns, and full-length mock tests—available 24/7 with instant enrollment.",
    formats: ["On-Demand Practice Course"],
    planned: [
      "Direct self-serve catalog across AP courses, Digital SAT, and AMC/Olympiad problem sets",
      "Inside preview of unit checkpoints, step-by-step explanations & score analytics",
      "Instant self-serve checkout (no consultation required)"
    ]
  },

  // AP Courses: 22 Subject Comparison Hubs + 66 Dedicated Delivery Pages (1-on-1, Cohort, Practice Course)
  ...buildApHubAndDeliveryPages(),
  ...AP_BIO_PROGRAM_ROUTES,

  // Digital SAT, PSAT & ACT: 3 Exam Comparison Hubs + 9 Dedicated Delivery Pages
  ...satActExamHubs,
  ...satActDeliveryPages,

  // Competition & Olympiad Prep: 12 Contest Comparison Hubs + 36 Dedicated Delivery Pages
  ...competitionExamHubs,
  ...competitionDeliveryPages,

  // MCAT & DAT Pre-Health Prep: 2 Exam Comparison Hubs + 6 Dedicated Delivery Pages
  ...mcatDatExamHubs,
  ...mcatDatDeliveryPages,

  // Textbooks & Workbooks Store (5)
  {
    path: "books/index.html",
    group: "Textbooks & Workbooks Store",
    breadcrumb: ["Textbooks & Workbooks"],
    title: "Textbooks & Exam Workbooks",
    subtitle: "Clear, concept-first textbooks and problem workbooks written by Master Your Courses educators across AP, SAT, ACT, Competitions, MCAT, and DAT.",
    formats: [],
    planned: [
      "Complete catalog of published print and digital textbooks & workbooks",
      "Sample chapter previews and table of contents for every book",
      "Direct ordering links and bundle options with our practice courses"
    ]
  },
  {
    path: "books/ap-prep-books.html",
    group: "Textbooks & Workbooks Store",
    breadcrumb: ["Textbooks & Workbooks", "AP Textbooks"],
    title: "AP Textbooks & Unit Workbooks",
    subtitle: "Structured textbooks and exam-level MCQ/FRQ workbooks for AP Sciences, Calculus, Statistics, Computer Science, and Humanities.",
    formats: [],
    planned: [
      "Unit-by-unit concept lessons paired with graded practice sets and full solutions",
      "Built for both self-study students and classroom/tutoring use",
      "Sample pages and direct purchase options"
    ]
  },
  {
    path: "books/sat-act-books.html",
    group: "Textbooks & Workbooks Store",
    breadcrumb: ["Textbooks & Workbooks", "SAT & ACT Books"],
    title: "Digital SAT & ACT Prep Books",
    subtitle: "Focused strategy guides and realistic practice problem books for Digital SAT Reading & Writing, Math, and the ACT.",
    formats: [],
    planned: [
      "Complete grammar, reading comprehension, and math topic books",
      "Realistic practice sets with step-by-step written solutions",
      "Sample chapters and ordering links"
    ]
  },
  {
    path: "books/competition-math-books.html",
    group: "Textbooks & Workbooks Store",
    breadcrumb: ["Textbooks & Workbooks", "Competition Books"],
    title: "AMC, AIME & Olympiad Problem Books",
    subtitle: "Problem-solving books teaching counting, number theory, geometry, algebra, and physics competition intuition from the ground up.",
    formats: [],
    planned: [
      "Graded problem sets from AMC 8/10/12 foundations through AIME and F=ma",
      "Multiple solution approaches highlighting how to spot the key idea",
      "Sample chapters and ordering links"
    ]
  },
  {
    path: "books/mcat-dat-books.html",
    group: "Textbooks & Workbooks Store",
    breadcrumb: ["Textbooks & Workbooks", "MCAT & DAT Books"],
    title: "MCAT & DAT Review Books",
    subtitle: "High-clarity review textbooks and passage workbooks for Biology, Biochemistry, General & Organic Chemistry, Physics, CARS, and PAT.",
    formats: [],
    planned: [
      "Focused science review without bloated filler chapters",
      "Passage-based practice questions and worked explanations",
      "Sample chapters and ordering links"
    ]
  },

  // Course & IB Tutoring Levels (3)
  {
    path: "programs/high-school-tutoring.html",
    phase: 2,
    group: "Course & IB Tutoring",
    breadcrumb: ["Programs", "Course & IB Tutoring", "High School & Honors"],
    title: "High School & Honors 1-on-1 Tutoring",
    subtitle: "Private mentorship aligned to your school’s exact pacing across Algebra, Geometry, Precalculus, Biology, Chemistry, Physics, and English.",
    formats: FORMATS_TUTORING,
    planned: ["Unit test & midterm/final exam preparation ahead of school pacing", "Custom homework & lab-report mastery without crutch shortcuts", "Direct parent progress updates"]
  },
  {
    path: "programs/ib-diploma-prep.html",
    phase: 2,
    group: "Course & IB Tutoring",
    breadcrumb: ["Programs", "Course & IB Tutoring", "IB Diploma (HL & SL)"],
    title: "IB Diploma (HL & SL) 1-on-1 Tutoring",
    subtitle: "First-principles 1-on-1 mentorship for IB Math AA/AI (HL & SL), IB Physics, IB Chemistry, IB Biology, and IB Economics—covering Papers 1–3 and Internal Assessments (IAs).",
    formats: FORMATS_TUTORING,
    planned: [
      "Level-7 exam mastery across IB HL and SL Mathematics (Analysis & Approaches / Applications), Sciences & Economics",
      "Ethical, structured 1-on-1 guidance on IB Internal Assessments (IAs) and Extended Essay (EE) quantitative framing",
      "Targeted Paper 1, Paper 2 & Paper 3 past-exam coaching matched to your school’s IB pacing"
    ]
  },
  {
    path: "programs/university-tutoring.html",
    phase: 2,
    group: "Course & IB Tutoring",
    breadcrumb: ["Programs", "Course & IB Tutoring", "University & Pre-Med STEM"],
    title: "University & Pre-Med 1-on-1 STEM Tutoring",
    subtitle: "Rigorous 1-on-1 support from graduate-level researchers and doctors across Calculus I–III, Linear Algebra, Gen Chem, Organic Chem, Physics, and Stats.",
    formats: FORMATS_TUTORING,
    planned: ["Matched directly to your university professor’s syllabus & problem sets", "Pre-med weed-out course protection (Gen Chem, Organic Chem, Physics, Biochem)", "Midterm & final exam simulation"]
  },
  // Research & Admissions 1-on-1 Programs (5)
  {
    path: "programs/stem-research-mentorship.html",
    phase: 2,
    group: "Research & Admissions — Research",
    breadcrumb: ["Programs", "Research & Admissions", "Independent Research & Publication"],
    title: "1-on-1 Independent Research & Paper Publication",
    subtitle: "Work directly with PhD researchers and university faculty to scope, model, and write an original research paper across AI/CS, Mathematics, Physics, Chemistry, Biology, or Economics.",
    formats: FORMATS_TUTORING,
    planned: [
      "1-on-1 research topic scoping, literature review, computational/quantitative modeling, and formal manuscript drafting",
      "Target journal, conference preprint, AP Research, and university research-supplement portfolio guidance",
      "Matched directly with active PhD and academic researchers in your exact field of interest"
    ]
  },
  {
    path: "programs/science-fair-isef-mentorship.html",
    phase: 2,
    group: "Research & Admissions — Research",
    breadcrumb: ["Programs", "Research & Admissions", "Science Fair, ISEF & Regeneron STS"],
    title: "Science Fair, ISEF & Regeneron STS 1-on-1 Mentorship",
    subtitle: "Competition-focused research mentorship for Regeneron STS, Regeneron ISEF, JSHS, and CWSF—covering experimental rigor, statistical validation, competition boards, and live judge defense.",
    formats: FORMATS_TUTORING,
    planned: [
      "Hypothesis framing, experimental/computational validation, and statistical significance testing built for competition rubrics",
      "Regeneron STS 20-page research report, ISEF quad-chart / poster architecture, and SRC/IRB compliance checklists",
      "Mock oral presentations and rapid-fire PhD judge Q&A defense rehearsals"
    ]
  },
  {
    path: "programs/early-admissions-summer-programs.html",
    phase: 2,
    group: "Research & Admissions — Admissions",
    breadcrumb: ["Programs", "Research & Admissions", "Grades 8–11 & Summer Programs"],
    title: "Grades 8–11 Academic Roadmap & Selective Summer Programs",
    subtitle: "Multi-year 1-on-1 positioning across course rigor, APs, Olympiads, and selective STEM summer program applications (MIT RSI, MITES, SSP, Simons, Garcia, PROMYS, Ross, and Shad).",
    formats: FORMATS_TUTORING,
    planned: [
      "Year-by-year Grades 8–11 course selection, standardized testing, competition, and leadership architecture",
      "End-to-end application & essay mentorship for ultra-selective research and math/science summer programs",
      "Building an authentic intellectual spike long before senior-year college applications open"
    ]
  },
  {
    path: "programs/college-admissions-counseling.html",
    phase: 2,
    group: "Research & Admissions — Admissions",
    breadcrumb: ["Programs", "Research & Admissions", "Undergraduate Admissions (U.S. & Canada)"],
    title: "Selective U.S. & Canadian Undergraduate Admissions Advising",
    subtitle: "1-on-1 senior application strategy, school list architecture, essays, and interview coaching for Ivy League, MIT, Stanford, UC, and top Canadian programs (Waterloo AIF, U of T, UBC, McGill).",
    formats: FORMATS_TUTORING,
    planned: [
      "Balanced Reach/Target/Safety list strategy across ED/REA/EA/RD in the U.S. and competitive Canadian engineering/CS faculties",
      "Common App personal statement, UC PIQs, MIT/Ivy technical supplements, and Waterloo AIF / U of T supplemental coaching",
      "Research abstract supplements, recommendation strategy, and mock alumni/video interview preparation"
    ]
  },
  {
    path: "programs/medical-dental-admissions.html",
    phase: 2,
    group: "Research & Admissions — Admissions",
    breadcrumb: ["Programs", "Research & Admissions", "BS/MD, Medical & Dental Admissions"],
    title: "BS/MD, Medical & Dental School Admissions Advising",
    subtitle: "1-on-1 advising with MD, DMD, and academic faculty for high school Direct BS/MD pathways and undergraduate Medical & Dental School applications (AMCAS, AACOMAS, TMDSAS, OMSAS, and AADSAS).",
    formats: FORMATS_TUTORING,
    planned: [
      "Pre-med & pre-dental clinical, shadowing, research, and MCAT/DAT timeline planning",
      "Primary personal statements, Work & Activities framing, school-specific secondary essays, and Direct BS/MD supplements",
      "CASPer / PREview situational judgment strategy plus realistic MMI and traditional panel mock interviews"
    ]
  },

  // Root Company, Conversion, Portal & Legal Pages (15)
  {
    path: "about.html",
    status: "live",
    group: "Company & Proof",
    breadcrumb: ["About Us"],
    title: "About Master Your Courses",
    subtitle: "Our story, our teaching approach, and the specialist mentors behind Master Your Courses, founded in Calgary in 2021.",
    formats: [],
    planned: [
      "Founder story: Masoud Habibidavijani and why Master Your Courses began",
      "Three ideas behind everything we teach: strong foundation, learning by example, the right support",
      "Award-winning mentors, verified family reviews, and our Calgary home base"
    ]
  },
  {
    path: "methodology.html",
    group: "Company & Proof",
    breadcrumb: ["How It Works"],
    title: "How It Works — Our 6-Step Mastery System",
    subtitle: "Inside our diagnostic-first pedagogy, exam-calibrated practice platform, between-session Q&A, and parent progress tracking.",
    formats: [],
    planned: ["Step-by-step walkthrough from Day 1 Diagnostic to Exam Day", "Inside look at student practice sets, mock checkpoints & progress dashboards", "Why first-principles intuition outperforms formula cramming"]
  },
  {
    path: "mentors.html",
    group: "Company & Proof",
    breadcrumb: ["Mentors"],
    title: "Meet Our Mentors",
    subtitle: "Explore our selective faculty of National Virtual Teachers of the Year, Killam Award-winning university instructors, researchers, and doctors.",
    formats: [],
    planned: ["Filterable mentor profiles across AP, Digital SAT, Olympiads & University STEM", "Our <3% mentor selection & teaching-audition standards", "How we match your student by subject, baseline, and learning style"]
  },
  {
    path: "results.html",
    status: "live",
    group: "Company & Proof",
    breadcrumb: ["Student Results"],
    title: "Student Results, Parent Reviews & Score Reports",
    subtitle: "Verified AP 5s, C-to-A grade turnarounds, 9 parent & student video interviews, score snapshots, and Google, Trustpilot & Facebook reviews.",
    formats: [],
    planned: ["Filterable video & written stories from parents and students", "Score-jump case studies across AP STEM, Digital SAT & Course Tutoring", "University matriculation highlights"]
  },
  // Free Resources & SEO Hub-and-Spoke Wing (29)
  {
    path: "resources/index.html",
    group: "Free Resources — Hub",
    breadcrumb: ["Free Resources"],
    title: "Free Learning Hub — Practice, Mock Exams, Calculators & Guides",
    subtitle: "Explore free exam-calibrated practice questions, diagnostic mock tests, score calculators, and study roadmaps built by our mentors.",
    formats: [],
    planned: [
      "Filterable directory by exam (22 AP courses, Digital SAT, AMC/AIME, F=ma, USACO) and resource type",
      "Direct access to interactive score calculators, topic quizzes, diagnostic tests, and formula sheets",
      "Tailored recommendations for On-Demand Practice Courses, Live Group Cohorts, and 1-on-1 Mentorship"
    ]
  },
  {
    path: "tools/index.html",
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators"],
    title: "Interactive Score Calculators & Academic Tools",
    subtitle: "Instant, curve-calibrated score calculators for all 22 AP exams, the adaptive Digital SAT, AMC/AIME cutoffs, and weighted high school GPA.",
    formats: [],
    planned: [
      "Interactive sliders converting raw MCQ + FRQ scores into projected 1–5 AP or 400–1600 SAT scores",
      "Historical exam curve comparisons & target-score gap analysis",
      "One-click study plan based on how many points you need for your target score"
    ]
  },
  {
    path: "tools/ap-score-calculators.html",
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "AP Score Calculators"],
    title: "AP Score Calculators (All 22 AP Exams)",
    subtitle: "Calculate your projected 1–5 AP score using official section weights and updated College Board rubric curves across every major AP course.",
    formats: [],
    planned: [
      "Subject-specific MCQ & FRQ sliders for AP Bio, Chem, Physics 1/2/C, Calc AB/BC, Stats, CS, Econ, Psych, English & History",
      "Exact raw-score cutoffs needed to lock in an AP 4 or 5",
      "Direct links to unit practice sets for any weak FRQ section"
    ]
  },
  {
    path: "tools/digital-sat-score-calculator.html",
    phase: 2,
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "Digital SAT Score Calculator"],
    title: "Digital SAT Score Calculator",
    subtitle: "Estimate your scaled Reading & Writing (200–800) and Math (200–800) scores across adaptive Module 1 and Module 2 routing.",
    formats: [],
    planned: [
      "Interactive Module 1 + Module 2 adaptive routing score estimator",
      "Breakdown of how hard-module vs. easy-module routing impacts 1500+ ceilings",
      "Recommended Digital SAT practice drills to close your exact score gap"
    ]
  },
  {
    path: "tools/amc-aime-cutoff-calculator.html",
    phase: 2,
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "AMC & AIME Cutoff Calculator"],
    title: "AMC 10 / 12 & AIME Qualification Calculator",
    subtitle: "Model answered vs. blank strategy (+6 correct, +1.5 blank, 0 wrong) and compare against historical AIME, Honor Roll, and USAMO index cutoffs.",
    formats: [],
    planned: [
      "Real-time AMC 10/12 score & AIME qualification probability calculator",
      "USA(J)MO index calculator (AMC score + 10 × AIME score) with historical cutoffs",
      "Pacing & blank-vs-guess strategy simulator"
    ]
  },
  {
    path: "tools/gpa-calculator.html",
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "Weighted & AP GPA Calculator"],
    title: "High School Weighted & AP GPA Calculator",
    subtitle: "Calculate both unweighted (4.0) and weighted Honors/AP/IB GPA across semesters to plan an ambitious, balanced course load.",
    formats: [],
    planned: [
      "Semester-by-semester unweighted & weighted (+0.5 Honors / +1.0 AP) GPA calculator",
      "Cumulative GPA projection tool for upcoming junior and senior AP schedules",
      "Guidance on high-impact STEM course selection"
    ]
  },
  {
    path: "tools/act-score-calculator.html",
    phase: 2,
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "ACT Score Calculator"],
    title: "ACT Composite Score Calculator (1–36)",
    subtitle: "Convert raw section scores across English, Math, Reading, and Science into scaled 1–36 section and composite ACT scores.",
    formats: [],
    planned: [
      "Interactive 1–36 section and composite score calculator updated for the current ACT",
      "Target-score gap breakdown showing where a few extra questions raise your composite",
      "Links to matching ACT practice drills"
    ]
  },
  {
    path: "tools/mcat-score-calculator.html",
    phase: 2,
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "MCAT Score Calculator"],
    title: "MCAT Score Calculator (472–528)",
    subtitle: "Estimate your scaled 118–132 section scores and 472–528 total MCAT score across Chem/Phys, CARS, Bio/Biochem, and Psych/Soc.",
    formats: [],
    planned: [
      "Four-section raw-to-scaled MCAT score & percentile estimator",
      "Breakdown of points needed for 510+, 515+, and 520+ milestones",
      "Recommended MCAT passage sets based on your lowest section"
    ]
  },
  {
    path: "tools/study-schedule-planner.html",
    group: "Free Resources — Calculators & Study Tools",
    breadcrumb: ["Free Resources", "Tools & Calculators", "Study Schedule & Exam Dates"],
    title: "Exam Date Countdown & Study Schedule Generator",
    subtitle: "Track official AP, Digital SAT, AMC, AIME, and Olympiad exam dates and generate a custom week-by-week review schedule.",
    formats: [],
    planned: [
      "Interactive 2026–2027 AP, Digital SAT & Olympiad exam countdown calendar",
      "Custom weekly study-plan generator based on test date and available hours per week",
      "Built-in checkpoint milestones for unit reviews and full-length mock tests"
    ]
  },
  {
    path: "practice/index.html",
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes"],
    title: "Free Practice Questions, Quizzes & Flashcards",
    subtitle: "Sharpen your intuition on application-heavy AP MCQs & FRQs, hard Digital SAT Module 2 problems, Olympiad drills, and active-recall decks.",
    formats: [],
    planned: [
      "Bite-sized 5-to-15 question topic quizzes with instant step-by-step explanations",
      "Active-recall flashcard decks and university STEM worked problem sets",
      "Seamless preview of our full On-Demand Practice Courses"
    ]
  },
  {
    path: "practice/ap-practice-questions.html",
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "AP Practice Questions"],
    title: "Free AP Practice Questions & Unit Quizzes",
    subtitle: "Unit-by-unit practice questions and rubric-scored FRQ walkthroughs across AP Sciences, Math, Computer Science, Economics, English, and History.",
    formats: [],
    planned: [
      "Unit quizzes for all 22 AP courses with detailed first-principles explanations",
      "Worked College Board-style FRQ examples & common trap breakdowns",
      "Unlockable full-course problem banks via On-Demand Practice Courses"
    ]
  },
  {
    path: "practice/sat-practice-questions.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "Digital SAT Practice"],
    title: "Free Digital SAT Practice Questions & Skill Quizzes",
    subtitle: "High-difficulty Reading & Writing craft/inference passages and Module 2 Math problems with Desmos and algebraic walkthroughs.",
    formats: [],
    planned: [
      "Skill-tagged verbal quizzes (Rhetorical Synthesis, Logical Completion, Boundaries, Cross-Text)",
      "Hard Module 2 Math drills (nonlinear systems, circle geometry, parameter constants)",
      "Instant scoring & timing benchmarks"
    ]
  },
  {
    path: "practice/competition-problems.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "Competition Problems"],
    title: "Free AMC, AIME, F=ma & Olympiad Worked Problems",
    subtitle: "Curated competition problems in algebra, number theory, geometry, combinatorics, mechanics, and algorithms—solved from first principles.",
    formats: [],
    planned: [
      "Difficulty-graded problem sets for AMC 8, AMC 10/12, AIME, Waterloo Euclid, F=ma & USACO",
      "Multiple solution paths showing how experienced competitors spot the key insight",
      "Topic tags linking directly to structured Olympiad training"
    ]
  },
  {
    path: "practice/ap-flashcards.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "AP Flashcards"],
    title: "Free Active-Recall AP Flashcards & Key-Term Decks",
    subtitle: "Spaced, concept-driven flashcard decks for high-volume AP exams including AP Biology, Psychology, U.S. History, World History, Gov, Human Geo, and Chemistry.",
    formats: [],
    planned: [
      "Unit-by-unit active-recall decks (processes, landmark SCOTUS cases, historical periods, reactions & pathways)",
      "Confidence-graded review mode that resurfaces missed concepts automatically",
      "Direct links to matching unit MCQs and FRQ drills"
    ]
  },
  {
    path: "practice/act-practice-questions.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "ACT Practice Questions"],
    title: "Free ACT Practice Questions & Section Quizzes",
    subtitle: "Timed practice passages and math drills across ACT English, Math, Reading, and Science with clear explanations.",
    formats: [],
    planned: [
      "Topic quizzes for rhetorical English rules, ACT geometry/trig, reading speed, and data passages",
      "Step-by-step explanations and pacing benchmarks",
      "Direct preview of our full ACT prep options"
    ]
  },
  {
    path: "practice/mcat-dat-practice-questions.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "MCAT & DAT Practice"],
    title: "Free MCAT & DAT Practice Passages & Questions",
    subtitle: "Experimental science passages, CARS practice, discrete questions, and DAT Perceptual Ability drills with worked explanations.",
    formats: [],
    planned: [
      "AAMC-style Chem/Phys, Bio/Biochem, Psych/Soc, and CARS practice sets",
      "DAT Natural Sciences and PAT spatial reasoning sample sets",
      "Detailed walkthroughs of every answer choice"
    ]
  },
  {
    path: "practice/university-stem-problems.html",
    phase: 2,
    group: "Free Resources — Practice, Quizzes & Flashcards",
    breadcrumb: ["Free Resources", "Practice & Quizzes", "University STEM Problems"],
    title: "Free University & Pre-Med STEM Worked Problems",
    subtitle: "Midterm- and final-caliber worked problems across Calculus I–III, Linear Algebra, Differential Equations, General & Organic Chemistry, and Physics.",
    formats: [],
    planned: [
      "Step-by-step university exam problems with full derivations and mechanism arrows",
      "Organized by standard undergraduate & pre-med course topics",
      "Direct path to 1-on-1 University STEM Tutoring when you want tailored syllabus support"
    ]
  },
  {
    path: "solutions/index.html",
    group: "Free Resources — Past Exam & FRQ Solutions",
    breadcrumb: ["Free Resources", "Past Exam Solutions"],
    title: "Past Exam & Official FRQ Solutions Archive",
    subtitle: "Year-by-year step-by-step written and video walkthroughs for past AP Free-Response Questions, AMC, AIME, Waterloo CEMC, F=ma, USAPhO, and Olympiads.",
    formats: [],
    planned: [
      "Searchable archive by exam, year, and question number",
      "Rubric point-by-point breakdowns showing how graders award full credit",
      "Links from every past problem to targeted practice sets on the exact underlying concept"
    ]
  },
  {
    path: "solutions/ap-frq-solutions.html",
    group: "Free Resources — Past Exam & FRQ Solutions",
    breadcrumb: ["Free Resources", "Past Exam Solutions", "AP FRQ Solutions"],
    title: "Past AP Free-Response (FRQ) Solutions & Rubric Walkthroughs",
    subtitle: "Clear, first-principles solutions and scoring-guideline commentary for recent AP Free-Response exams across all 22 AP subjects.",
    formats: [],
    planned: [
      "Year-by-year AP FRQ walkthroughs for Sciences, Math, CS, Economics, English & History",
      "Common student traps that cost rubric points—and how to avoid them",
      "Related unit study guides and practice drills for each FRQ part"
    ]
  },
  {
    path: "solutions/amc-aime-solutions.html",
    phase: 2,
    group: "Free Resources — Past Exam & FRQ Solutions",
    breadcrumb: ["Free Resources", "Past Exam Solutions", "AMC & AIME Solutions"],
    title: "Past AMC 8, AMC 10, AMC 12 & AIME Worked Solutions",
    subtitle: "Intuitive, multi-method solutions for past AMC 8, AMC 10A/10B, AMC 12A/12B, and AIME I/II contest problems.",
    formats: [],
    planned: [
      "Both clean algebraic/geometric proofs and fast contest-day synthetic shortcuts",
      "Tagged by topic (Number Theory, Counting, Geometry, Algebra) and difficulty",
      "Direct bridges into AIME & USAMO training tracks"
    ]
  },
  {
    path: "solutions/waterloo-euclid-solutions.html",
    phase: 2,
    group: "Free Resources — Past Exam & FRQ Solutions",
    breadcrumb: ["Free Resources", "Past Exam Solutions", "Waterloo CEMC Solutions"],
    title: "Past Waterloo Euclid, Fermat, Cayley & Pascal Solutions",
    subtitle: "Model written-proof and short-answer solutions for University of Waterloo CEMC mathematics competitions.",
    formats: [],
    planned: [
      "Full-mark Euclid written-solution formatting examples for Questions 7–10",
      "Part C multi-step breakthroughs for Pascal, Cayley & Fermat contests",
      "Honour Roll preparation benchmarks"
    ]
  },
  {
    path: "solutions/olympiad-solutions.html",
    phase: 2,
    group: "Free Resources — Past Exam & FRQ Solutions",
    breadcrumb: ["Free Resources", "Past Exam Solutions", "Science & CS Olympiad Solutions"],
    title: "Past F=ma, USAPhO, USNCO, USABO & USACO Solutions",
    subtitle: "Rigorous derivations, chemical mechanisms, experimental breakdowns, and C++/Java/Python code walkthroughs for national Olympiads.",
    formats: [],
    planned: [
      "F=ma & USAPhO mechanics and electromagnetism derivations",
      "USNCO Local/National and USABO Open/Semifinal worked explanations",
      "USACO Bronze, Silver, Gold & Platinum algorithmic complexity walkthroughs"
    ]
  },
  {
    path: "mock-exams/index.html",
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams"],
    title: "Free Diagnostic & Sample Mock Exams",
    subtitle: "Benchmark your current score under realistic timed conditions and receive a personalized topic-by-topic gap report.",
    formats: [],
    planned: [
      "Timed online diagnostic exams for the Digital SAT, AP courses, and AMC contests",
      "Detailed score breakdown highlighting conceptual vs. pacing errors",
      "Recommended roadmap across On-Demand Practice, Live Cohorts, or 1-on-1 Mentorship"
    ]
  },
  {
    path: "mock-exams/digital-sat-diagnostic.html",
    phase: 2,
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams", "Digital SAT Diagnostic"],
    title: "Free Adaptive Digital SAT Diagnostic Exam",
    subtitle: "Take a timed, adaptive Digital SAT Reading & Writing + Math diagnostic to pinpoint your baseline score and fastest path past 1500+.",
    formats: [],
    planned: [
      "Realistic two-stage adaptive Digital SAT interface with built-in Desmos graphing calculator",
      "Domain-by-domain accuracy & pacing analytics",
      "Custom 10-to-16 week study plan generated from your results"
    ]
  },
  {
    path: "mock-exams/ap-diagnostics.html",
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams", "AP Readiness Diagnostics"],
    title: "Free AP Readiness & Mid-Year Diagnostic Exams",
    subtitle: "Assess where you stand on a 1–5 scale weeks or months before May so you can close unit gaps early.",
    formats: [],
    planned: [
      "Subject readiness diagnostics across AP Bio, Chem, Physics 1/C, Calc AB/BC, Stats, CS & Humanities",
      "Unit-level mastery heatmap showing exactly which topics need review",
      "Step-by-step video & written explanations"
    ]
  },
  {
    path: "mock-exams/amc-placement-test.html",
    phase: 2,
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams", "AMC Placement Test"],
    title: "Free AMC 8 / 10 / 12 Placement Diagnostic",
    subtitle: "Identify your competition baseline across algebra, geometry, counting, and number theory before starting AIME-track training.",
    formats: [],
    planned: [
      "Timed 40-minute diagnostic calibrated to AMC 8, AMC 10, and AMC 12 benchmarks",
      "Four-pillar score profile (Algebra, Geometry, Number Theory, Combinatorics)",
      "Recommended competition cohort or 1-on-1 training level"
    ]
  },
  {
    path: "mock-exams/act-diagnostic.html",
    phase: 2,
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams", "ACT Diagnostic"],
    title: "Free ACT Diagnostic Practice Test",
    subtitle: "Take a realistic timed ACT diagnostic to benchmark your 1–36 composite score and compare SAT vs. ACT strengths.",
    formats: [],
    planned: [
      "Timed online ACT diagnostic with section-by-section scoring",
      "Side-by-side comparison to help students decide between the Digital SAT and ACT",
      "Personalized study plan based on your section breakdown"
    ]
  },
  {
    path: "mock-exams/mcat-dat-diagnostics.html",
    phase: 2,
    group: "Free Resources — Diagnostic & Mock Exams",
    breadcrumb: ["Free Resources", "Diagnostic Mock Exams", "MCAT & DAT Diagnostics"],
    title: "Free MCAT & DAT Baseline Diagnostic Tests",
    subtitle: "Establish your starting score across core pre-med or pre-dental sections before mapping out your multi-month study schedule.",
    formats: [],
    planned: [
      "Half-length MCAT diagnostic (Chem/Phys, CARS, Bio/Biochem, Psych/Soc) with 472–528 projection",
      "DAT baseline diagnostic covering Natural Sciences, PAT, Reading & Quantitative Reasoning",
      "Topic-level gap report and recommended study timeline"
    ]
  },
  {
    path: "guides/index.html",
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides"],
    title: "Study Guides, Formula Sheets & Exam Roadmaps",
    subtitle: "In-depth exam guides, printable formula sheets, FRQ rubrics, and STEM planning articles written by our educators and researchers.",
    formats: [],
    planned: [
      "Searchable library of AP unit guides, printable equation sheets & exam calendars",
      "Digital SAT 1500+ strategy playbooks & Desmos reference guides",
      "Parent guides to high school STEM sequencing & university preparation"
    ]
  },
  {
    path: "guides/ap-study-guides.html",
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "AP Study Guides"],
    title: "AP Study Guides, Formula Sheets & FRQ Rubrics",
    subtitle: "Clear, concept-first unit summaries, annotated equation sheets, and FRQ scoring checklists across all 22 AP courses.",
    formats: [],
    planned: [
      "Downloadable formula & reference guides for AP Physics, Chemistry, Calculus, Statistics & Biology",
      "'How to Score a 5' timelines & common FRQ mistake breakdowns",
      "Direct links to matching unit quizzes & practice sets"
    ]
  },
  {
    path: "guides/sat-prep-guides.html",
    phase: 2,
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "Digital SAT Guides"],
    title: "Digital SAT 1500+ Strategy & Desmos Guides",
    subtitle: "Complete playbooks on mastering Digital SAT grammar rules, dense reading passages, Desmos shortcuts, and hard Module 2 pacing.",
    formats: [],
    planned: [
      "Complete Digital SAT Standard English Conventions & rhetorical synthesis handbook",
      "High-speed Desmos regression, system-solving & slider techniques",
      "Week-by-week study schedules for 100–250+ point score jumps"
    ]
  },
  {
    path: "guides/olympiad-roadmaps.html",
    phase: 2,
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "Olympiad Roadmaps"],
    title: "AMC, AIME, F=ma & Olympiad Preparation Roadmaps",
    subtitle: "How ambitious students progress from school STEM classes to national distinction in Math, Physics, Chemistry, Biology, and Computing Olympiads.",
    formats: [],
    planned: [
      "Year-round competition calendar (AMC 8/10/12, AIME, Waterloo CEMC, F=ma, USNCO, USABO, USACO)",
      "Recommended book lists, topic prerequisites & training schedules by grade",
      "How Olympiad problem-solving strengthens MIT/Stanford/Ivy STEM applications"
    ]
  },
  {
    path: "guides/college-and-scholarships.html",
    phase: 2,
    group: "Free Resources — College, Scholarships & Summer",
    breadcrumb: ["Free Resources", "College & Scholarships"],
    title: "College, Scholarships & Summer Program Guides",
    subtitle: "Free roadmaps for selective college admissions, National Merit and merit scholarships, competitive STEM summer programs, and parent planning.",
    formats: [],
    planned: [
      "Grade-by-grade admissions roadmap from 9th grade through application season",
      "Merit-aid, National Merit, and scholarship deadline calendar",
      "STEM summer program and research internship directory with application timelines"
    ]
  },
  {
    path: "guides/stem-summer-programs.html",
    phase: 2,
    group: "Free Resources — College, Scholarships & Summer",
    breadcrumb: ["Free Resources", "College & Scholarships", "STEM Summer Programs"],
    title: "Prestigious STEM Summer Programs & High School Research Internships",
    subtitle: "Searchable parent and student guide to MIT RSI, MITES, Simons Summer Research, SSP, PROMYS, Ross, SUMaC, Clark Scholars, Waterloo Catalyst, and university lab internships.",
    formats: [],
    planned: [
      "Filterable directory by current grade (8th–11th), STEM discipline, cost/financial aid, and application deadline",
      "Candid breakdown of acceptance selectivity and how AP 5s + AMC/AIME/F=ma/USACO distinctions strengthen applications",
      "Timeline for cold-emailing university research labs, securing teacher recommendations, and framing STEM essays"
    ]
  },
  {
    path: "guides/scholarships-and-merit-aid.html",
    phase: 2,
    group: "Free Resources — College, Scholarships & Summer",
    breadcrumb: ["Free Resources", "College & Scholarships", "Scholarships & Merit Aid"],
    title: "Scholarships, National Merit & How SAT, ACT & AP Scores Unlock Aid",
    subtitle: "A clear family guide to PSAT/National Merit cutoffs, SAT/ACT university merit scholarship tiers, Canadian Schulich Leader awards, STEM competitions, and AP college-credit tuition savings.",
    formats: [],
    planned: [
      "State-by-state PSAT/NMSQT National Merit Semifinalist cutoffs and full-tuition Finalist university packages",
      "How raising Digital SAT / ACT scores unlocks automatic and competitive merit scholarships across U.S. & Canadian universities",
      "Major STEM awards (Schulich Leader, Regeneron STS, Loran, Coca-Cola) plus how AP 4s and 5s save thousands in college credits"
    ]
  },
  {
    path: "guides/college-admissions-roadmaps.html",
    phase: 2,
    group: "Free Resources — College, Scholarships & Summer",
    breadcrumb: ["Free Resources", "College & Scholarships", "College Admissions Roadmaps"],
    title: "College Admissions & Selective University STEM Roadmaps",
    subtitle: "Grade-by-grade (9th–12th) academic planning and school-by-school breakdowns of what MIT, Stanford, the Ivies, Duke, NYU, U of T, Waterloo, and UBC look for in STEM and Pre-Med applicants.",
    formats: [],
    planned: [
      "Year-by-year 9th–12th grade course rigor, standardized testing, and Olympiad / research milestones",
      "University STEM spotlight profiles (MIT, Harvard, Stanford, Caltech, Penn, U of T Engineering Science, Waterloo CS/SE, UBC Science)",
      "Engineering & CS vs. Pre-Med / BS-MD admissions positioning and current SAT/ACT testing policies"
    ]
  },
  {
    path: "guides/parent-academic-guides.html",
    phase: 2,
    group: "Free Resources — College, Scholarships & Summer",
    breadcrumb: ["Free Resources", "College & Scholarships", "Parent Guides"],
    title: "Parent Guides — AP Course Loads & STEM Admissions Strategy",
    subtitle: "Practical, candid advice for parents navigating Honors vs. AP placement, SAT timing, STEM competitions, and balanced student schedules.",
    formats: [],
    planned: [
      "Grade-by-grade STEM course sequencing (8th grade through 12th grade)",
      "When to choose 1-on-1 Mentorship vs. a Live Cohort vs. an On-Demand Practice Course",
      "How top universities evaluate AP exam scores, Digital SATs & Olympiad distinctions"
    ]
  },
  {
    path: "guides/university-stem-guides.html",
    phase: 2,
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "University STEM Guides"],
    title: "University & Pre-Med STEM Formula & Summary Sheets",
    subtitle: "Concise reference sheets and exam study guides for Calculus I–III, Linear Algebra, Organic Chemistry reactions, General Chemistry, and Physics.",
    formats: [],
    planned: [
      "Organic Chemistry reaction & mechanism summary maps for pre-med students",
      "Multivariable Calculus, Taylor series & Linear Algebra theorem cheat sheets",
      "Midterm & final exam preparation checklists"
    ]
  },
  {
    path: "guides/mcat-dat-study-guides.html",
    phase: 2,
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "MCAT & DAT Guides"],
    title: "MCAT & DAT Study Guides, Equations & Schedules",
    subtitle: "High-yield amino acid, biochemistry, organic chemistry, physics equation sheets, and 3-to-6 month study schedules.",
    formats: [],
    planned: [
      "Printable MCAT physics equations, metabolic pathways, and amino acid reference sheets",
      "DAT biology, organic chemistry reaction summaries, and PAT strategy guides",
      "Sample 12-week and 24-week MCAT & DAT study calendars"
    ]
  },
  {
    path: "guides/video-lessons.html",
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Study Guides", "Concept Video Library"],
    title: "Free Concept Video Lessons & Exam Crash Courses",
    subtitle: "Short, high-clarity video breakdowns teaching notoriously tough AP, Digital SAT, and Olympiad topics from first principles.",
    formats: [],
    planned: [
      "5-to-15 minute concept walkthroughs organized by subject and unit",
      "Live problem-solving demonstrations showing how top mentors attack unfamiliar questions",
      "Paired practice quizzes right below every video"
    ]
  },
  {
    path: "workshops/index.html",
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Live Workshops & Seminars"],
    title: "Free Live Workshops & Parent Strategy Seminars",
    subtitle: "Seasonal live exam-strategy clinics for students and academic planning Q&As for parents—hosted by our lead mentors.",
    formats: [],
    planned: [
      "Upcoming live AP Spring Review Clinics, Digital SAT 1500+ Strategy Sessions & AMC Workshops",
      "Parent seminars on STEM course planning, exam timelines & university readiness",
      "On-demand recordings of past workshops"
    ]
  },
  {
    path: "blog/index.html",
    phase: 2,
    group: "Free Resources — Guides, Videos & Workshops",
    breadcrumb: ["Free Resources", "Exam Updates & Articles"],
    title: "Exam Updates, Score Analysis & Admissions Articles",
    subtitle: "Timely analysis on AP score distributions, Digital SAT & ACT updates, Olympiad cutoffs, and university STEM admissions.",
    formats: [],
    planned: [
      "Annual AP, SAT, ACT, AMC, and MCAT score-distribution breakdowns",
      "Plain-English guides whenever College Board, ACT, MAA, or AAMC updates an exam format",
      "Practical advice from our mentors on course selection and test-day strategy"
    ]
  },
  {
    path: "pricing.html",
    group: "Company & Proof",
    breadcrumb: ["Plans & Tuition"],
    title: "Plans, Formats & Tuition Overview",
    subtitle: "Clear options across self-serve Textbooks, On-Demand Practice Courses, Live Group Cohorts, and custom 1-on-1 Mentorship.",
    formats: [],
    planned: [
      "Side-by-side comparison of Textbooks, On-Demand Practice Courses, Live Group Cohorts, and 1-on-1 Mentorship",
      "Transparent self-serve pricing for Practice Courses & Textbooks plus cohort tuition ranges",
      "How custom 1-on-1 Mentorship plans are tailored during your Academic Consultation"
    ]
  },
  {
    path: "schools.html",
    group: "Company & Proof",
    breadcrumb: ["For Schools & Educators"],
    title: "For Schools, Districts & Classroom Educators",
    subtitle: "Bring Master Your Courses textbooks, exam-calibrated practice banks, and specialist review clinics to your classroom or school.",
    formats: [],
    isSchoolsDestination: true,
    planned: [
      "Classroom Textbook & Workbook Sets — desk-copy requests and school Purchase Order (PO) support",
      "Classroom Practice-Platform Access — section & department licensing for AP, SAT/ACT, and Olympiad problem banks",
      "School-Sponsored Bootcamps & Clubs — Spring AP review clinics, school-day SAT bootcamps, and AMC/Olympiad club coaching",
      "Simple School & Educator Inquiry / Desk-Copy Request form"
    ]
  },
  {
    path: "faq.html",
    status: "live",
    group: "Company & Proof",
    breadcrumb: ["FAQ"],
    title: "Frequently Asked Questions",
    subtitle: "Answers for parents and students on 1-on-1 mentorship, live cohorts, on-demand courses, mentor matching, scheduling, platform tools, and tuition.",
    formats: [],
    planned: [
      "Searchable 6-category FAQ across formats, subjects & timelines, mentor matching, platform tools, scheduling, and tuition",
      "Side-by-side 4-format comparison matrix and direct Academic Consultation access"
    ]
  },
  {
    path: "contact.html",
    status: "live",
    group: "Conversion & Portal",
    breadcrumb: ["Contact Us"],
    title: "Contact & Family Support",
    subtitle: "Email info@masteryourcourses.com, call toll-free at 1 (888) 555-0199, send our academic team a message, or view our Calgary office at Suite 3016, 3000-421 7th Avenue SW.",
    formats: [],
    planned: [
      "Direct email, toll-free phone & interactive contact form for families and educators",
      "Academic Consultation shortcut for prospective families",
      "Interactive Calgary office map & directions (Suite 3016, 3000-421 7th Avenue SW, T2P 4K9)"
    ]
  },
  {
    path: "careers.html",
    status: "live",
    group: "Company & Proof",
    breadcrumb: ["Become a Mentor"],
    title: "Become a Mentor at Master Your Courses",
    subtitle: "Apply to teach 1-on-1 or lead group cohorts—share your subject specialty, teaching certification or academic credentials, location, availability, and a 5–8 minute YouTube teaching demo.",
    formats: [],
    planned: [
      "What we look for: subject mastery, first-principles clarity & student empathy",
      "Step-by-step Unlisted YouTube teaching demo guide & live URL playback check",
      "5-part mentor application covering specialty, certification, location, setup & availability"
    ]
  },
  {
    path: "book-consultation.html",
    group: "Conversion & Portal",
    breadcrumb: ["Book a Consultation"],
    title: "Schedule Your Academic Consultation",
    subtitle: "Select a time with our Academic Advisory Team to review your student’s goals, coursework, and recommended roadmap.",
    formats: [],
    isBookingDestination: true,
    planned: [
      "Real-time scheduling with an Academic Advisor matched to your student’s grade and target exam",
      "Personalized review of current coursework, diagnostic scores, and timeline",
      "Instant calendar confirmation & pre-consultation preparation checklist"
    ]
  },
  {
    path: "whatsapp.html",
    group: "Conversion & Portal",
    breadcrumb: ["WhatsApp Concierge"],
    title: "Message Our Academic Team on WhatsApp",
    subtitle: "Direct messaging channel for quick parent questions before scheduling an Academic Consultation.",
    formats: [],
    planned: [
      "Direct WhatsApp chat with our Academic Advisory Team",
      "Fast answers on course fit, cohort schedules, and next steps"
    ]
  },
  {
    path: "login.html",
    status: "live",
    noindex: true,
    group: "Conversion & Portal",
    breadcrumb: ["Sign In"],
    title: "Sign In to Master Your Courses",
    subtitle: "Sign in as a student or parent to access your On-Demand Practice Courses, saved quiz & diagnostic scores, cohort replays, and 1-on-1 session schedule.",
    formats: [],
    isLoginDestination: true,
    planned: [
      "Unified student & parent portal authentication",
      "Saved quiz progress, diagnostic score analytics & study schedules",
      "1-on-1 session calendar, homework sets & cohort recordings"
    ]
  },
  {
    path: "basket.html",
    status: "live",
    noindex: true,
    group: "Conversion & Portal",
    breadcrumb: ["Basket"],
    title: "Your Basket",
    subtitle: "Courses, live cohorts and digital study guides, checked out together in one payment.",
    formats: [],
    planned: []
  },
  {
    path: "signup.html",
    status: "live",
    noindex: true,
    group: "Conversion & Portal",
    breadcrumb: ["Sign In", "Create Free Account"],
    title: "Create Your Free Account",
    subtitle: "Join as a student or parent—save diagnostic and quiz progress, access self-serve practice courses, or follow your student’s weekly mastery and session notes.",
    formats: [],
    isSignupDestination: true,
    planned: [
      "Student Account — take free diagnostics, save quiz & flashcard progress, build study schedules, and access courses",
      "Parent Account — link to your child’s profile, view real-time mastery & mock exam scores, read session notes, and manage enrollments",
      "Fast registration with email or Google sign-in"
    ]
  },
  {
    path: "privacy.html",
    group: "Legal & Social",
    breadcrumb: ["Legal", "Privacy Policy"],
    title: "Privacy Policy",
    subtitle: "How Master Your Courses protects student and family information across our mentorship and learning platform.",
    formats: [],
    planned: ["Data collection, student privacy protections & retention policy", "Contact details for privacy inquiries"]
  },
  {
    path: "terms.html",
    group: "Legal & Social",
    breadcrumb: ["Legal", "Terms of Service"],
    title: "Terms of Service",
    subtitle: "Enrollment terms, session scheduling policies, cohort guidelines, and platform usage terms.",
    formats: [],
    planned: ["1-on-1 rescheduling, cohort access & practice course license terms", "Academic integrity & account policies"]
  },
  {
    path: "refund-policy.html",
    group: "Legal & Social",
    breadcrumb: ["Legal", "Refunds & Cancellations (in Terms)"],
    title: "Refunds & Cancellations (redirects to Terms)",
    subtitle: "Clear return, shipping, and refund terms for physical textbooks, digital practice courses, live group cohorts, and 1-on-1 mentorship.",
    formats: [],
    planned: [
      "Shipping timelines, damaged-copy replacements, and return window for print textbooks",
      "Access, cancellation, and refund terms for On-Demand Practice Courses and Live Group Cohorts",
      "1-on-1 Mentorship session rescheduling and mentor rematch policy"
    ]
  },
  {
    path: "cookies.html",
    group: "Legal & Social",
    breadcrumb: ["Legal", "Cookie Policy"],
    title: "Cookie Policy",
    subtitle: "Details on essential session cookies, theme preferences, and analytics controls.",
    formats: [],
    planned: ["Essential vs. analytics cookie breakdown", "Browser & preference management controls"]
  },
  {
    path: "social.html",
    group: "Legal & Social",
    breadcrumb: ["Official Channels"],
    title: "Master Your Courses — Official Social Channels",
    subtitle: "Follow our exam-strategy breakdowns, AP/SAT study tips, and student spotlights across Facebook, Instagram, YouTube, TikTok, and X.",
    formats: [],
    isSocialDestination: true,
    planned: ["Direct links to verified Facebook, YouTube, Instagram, TikTok & X profiles"]
  }
];

// Advisor course pages and course overviews are real pages; release phases: see release_phases.mjs.
for (const page of SITEMAP_PAGES) {
  if (isLegalPath(page.path)) page.status = "live";
  const isRequestPage = isAdvisorCoursePath(page.path) || isTrackOverviewPath(page.path) || isOneOnOneServicePath(page.path);
  if (isRequestPage && coursePagePhase(page.path) === 1) page.status = "live";
  page.phase = page.status === "live" ? 1 : releasePhaseForPath(page.path);
}

const HUB_PATHS = new Set(Object.values(BREADCRUMB_HUB_URLS));

/** Format hubs list every program page sold in that format (the subject × format directory). */
const FORMAT_HUB_FORMATS = {
  "programs/1-on-1-mentorship.html": "1-on-1 Mentorship",
  "programs/live-cohorts.html": "Live Group Cohort",
  "programs/practice-courses.html": "On-Demand Practice Course"
};

/**
 * Child pages a hub must link to, so every route is reachable by crawlers while hubs are
 * still Coming Soon. Section hubs: pages whose parent breadcrumb maps to this hub.
 * Format hubs: every non-hub program page that offers the format.
 */
function getSectionChildren(page) {
  const format = FORMAT_HUB_FORMATS[page.path];
  if (format) {
    return SITEMAP_PAGES.filter(p =>
      p.path.startsWith("programs/") && !HUB_PATHS.has(p.path) && !FORMAT_HUB_FORMATS[p.path] && p.formats.includes(format)
    );
  }
  return SITEMAP_PAGES.filter(p =>
    p !== page && p.breadcrumb.length >= 2 && BREADCRUMB_HUB_URLS[p.breadcrumb[p.breadcrumb.length - 2]] === page.path
  );
}

function renderSectionChildren(page, prefix) {
  const children = getSectionChildren(page);
  if (!children.length) return "";
  const groups = new Map();
  for (const child of children) {
    if (!groups.has(child.group)) groups.set(child.group, []);
    groups.get(child.group).push(child);
  }
  const showGroupLabels = groups.size > 1;
  const heading = FORMAT_HUB_FORMATS[page.path]
    ? `Programs Available as ${FORMAT_HUB_FORMATS[page.path]}`
    : "Explore This Section";
  return `
        <div class="mt-6 text-left rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 shadow-xl p-6 sm:p-8">
          <div class="flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4 mb-5">
            <h2 class="text-sm sm:text-base font-extrabold uppercase tracking-wider font-display text-brand">${escapeHtml(heading)}</h2>
            <span class="shrink-0 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">${children.length} ${children.length === 1 ? "page" : "pages"}</span>
          </div>
          <div class="space-y-5">
            ${[...groups.entries()].map(([groupName, pages]) => {
              const minGroupPhase = Math.min(...pages.map(c => c.phase || 1));
              return `
            <div${minGroupPhase > 1 ? ` data-phase="${minGroupPhase}"` : ""}>
              ${showGroupLabels ? `<h3 class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display mb-2">${escapeHtml(groupName)}</h3>` : ""}
              <ul role="list" class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${pages.map(child => `
                <li${(child.phase || 1) > 1 ? ` data-phase="${child.phase}"` : ""}>
                  <a href="${prefix}${child.path}" class="group flex items-center justify-between gap-3 h-full rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-950/60 px-4 py-3 text-sm font-bold text-slate-800 dark:text-zinc-100 hover:border-indigo-500/50 hover:text-brand transition-colors">
                    <span>${escapeHtml(child.title)}</span>
                    <span aria-hidden="true" class="text-indigo-500/60 group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </a>
                </li>`).join("")}
              </ul>
            </div>`;
            }).join("")}
          </div>
        </div>`;
}

/** Fallback page for "Book a Consultation" links: opens the booking flow straight away. */
function renderBookingPage() {
  const bodyHtml = `
    <section class="surface-hero surface-full-bleed section-space-major">
      <div class="max-w-2xl mx-auto px-6 text-center">
        <span class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display">Speak With Our Team</span>
        <h1 id="main-heading" tabindex="-1" class="mt-5 text-4xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">Book a Call With Our Team</h1>
        <p class="mt-4 text-lg text-slate-600 dark:text-zinc-300">Answer a few quick questions about your student, then pick a time for a 30-minute call. We’ll talk through goals and recommend the option that fits.</p>
        <button type="button" data-open-consultation class="mt-8 min-h-[52px] px-8 py-3.5 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center">Get Started</button>
      </div>
    </section>`;
  return renderSharedShell({
    prefix: "./",
    title: "Book a Call With Our Team",
    description: "Answer a few questions about your student and book a 30-minute call with the Master Your Courses team.",
    canonicalPath: "book-consultation.html",
    noindex: true,
    bodyHtml,
    extraBodyScripts: `<script>addEventListener("load", function () { if (typeof openConsultationModal === "function") openConsultationModal(); });</script>`
  });
}

function renderNotFoundPage() {
  // Served for any missing URL at any depth, so links are root-absolute ("/").
  const prefix = "/";
  const links = [
    ["programs/index.html", "All Programs", "22 AP courses, SAT & ACT, Olympiads, MCAT & DAT, tutoring"],
    ["resources/index.html", "Free Resources", "Practice questions, mock exams, FRQ solutions & guides"],
    ["tools/index.html", "Score Calculators", "AP, Digital SAT, ACT, MCAT & AMC cutoff calculators"],
    ["mentors.html", "Meet Our Mentors", "Mentor backgrounds, subjects & credentials"],
    ["faq.html", "FAQ", "Formats, pricing, scheduling & mentor matching"],
    ["contact.html", "Contact Us", "Questions about programs, scheduling, or plans"]
  ];
  const bodyHtml = `
    <section class="relative overflow-hidden py-16 sm:py-24 px-6">
      <div class="max-w-3xl mx-auto relative z-10 text-center">
        <p class="text-7xl sm:text-8xl font-black font-display tracking-tight text-brand" aria-hidden="true">404</p>
        <h1 id="main-heading" tabindex="-1" class="mt-4 text-3xl sm:text-5xl font-black font-display tracking-tight leading-[1.08]">Page Not Found</h1>
        <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">The page you’re looking for may have moved or no longer exists. Here are the most popular places to continue.</p>
        <ul role="list" class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          ${links.map(([href, label, desc]) => `
          <li>
            <a href="${prefix}${href}" class="group flex flex-col h-full rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 p-4 hover:border-indigo-500/50 transition-colors">
              <span class="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand transition-colors">${escapeHtml(label)} &rarr;</span>
              <span class="mt-1 text-xs text-slate-500 dark:text-zinc-400">${escapeHtml(desc)}</span>
            </a>
          </li>`).join("")}
        </ul>
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="${prefix}index.html" class="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-bold text-sm sm:text-base hover:scale-[1.02] transition-transform shadow-lg text-center">&larr; Back to Homepage</a>
          <a href="${prefix}sitemap.html" class="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 font-bold text-sm sm:text-base hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-center">View Site Map &rarr;</a>
        </div>
      </div>
    </section>`;
  return renderSharedShell({
    prefix,
    title: "Page Not Found",
    description: "The page you requested could not be found. Explore Master Your Courses programs, free resources, and score calculators.",
    canonicalPath: "",
    noindex: true,
    bodyHtml
  });
}

function resolveExamPathConfig(page) {
  if (page.apSlug) {
    const course = AP_HUB_BY_SLUG[page.apSlug];
    if (!course) return null;
    return {
      slug: course.slug,
      hubFile: `${course.slug}.html`,
      subject: course.subject,
      isHub: Boolean(page.isApComparisonHub),
      mode: page.apMode || "",
      practicePhase: getApPracticeCoursePhase(course.slug)
    };
  }
  if (page.examSlug) {
    return {
      slug: page.examSlug,
      hubFile: page.examHubFile || `${page.examSlug}.html`,
      subject: page.examSubject,
      isHub: Boolean(page.isExamComparisonHub),
      mode: page.examMode || "",
      practicePhase: 2
    };
  }
  return null;
}

function renderApPathChooser(page, prefix) {
  const cfg = resolveExamPathConfig(page);
  if (!cfg) return "";

  const modes = [
    {
      key: "1-on-1",
      phase: 1,
      eyebrow: "Private Coaching",
      label: "1-on-1 Mentorship",
      href: `${prefix}programs/${cfg.slug}-1-on-1.html`,
      desc: "Customized diagnostic roadmap, 1-on-1 coaching, and weekly accountability tailored to your timeline.",
      cta: "Explore 1-on-1 Path"
    },
    {
      key: "cohort",
      phase: 1,
      eyebrow: "Small-Group Class",
      label: "Live Group Cohort",
      href: `${prefix}programs/${cfg.slug}-cohort.html`,
      desc: "Interactive weekly live classes, session replays, structured homework, and proctored mocks.",
      cta: "Explore Cohort Path"
    },
    {
      key: "practice-course",
      phase: cfg.practicePhase,
      eyebrow: "Self-Paced 24/7",
      label: "On-Demand Practice Course",
      href: `${prefix}programs/${cfg.slug}-practice-course.html`,
      desc: "Skill-tagged question banks, step-by-step explanations, and full-length mock exams.",
      cta: "Explore Practice Path"
    }
  ];

  const twoInPhase1 = cfg.practicePhase > 1;

  if (cfg.isHub) {
    const waysHeading = twoInPhase1
      ? `<span class="phase-only-1">2</span><span data-phase="2">3</span> Ways to Master ${escapeHtml(cfg.subject)}`
      : `3 Ways to Master ${escapeHtml(cfg.subject)}`;
    return `
        <div id="ap-delivery-paths" class="mt-10 text-left rounded-3xl border border-indigo-500/25 bg-white/95 dark:bg-zinc-900/95 shadow-xl p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 pb-4 mb-5">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-widest text-brand font-display">Step 1: Compare &amp; Choose Your Format</p>
              <h2 class="text-lg sm:text-xl font-black font-display text-slate-900 dark:text-white mt-0.5">${waysHeading}</h2>
            </div>
            <span class="text-xs font-semibold text-slate-500 dark:text-zinc-400">Dedicated page for each format</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3${twoInPhase1 ? " exam-paths-grid-p1-two" : ""} gap-3.5">
            ${modes.map(m => `
            <a href="${m.href}"${m.phase > 1 ? ` data-phase="${m.phase}"` : ""} class="group rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-zinc-950/70 p-4 flex flex-col justify-between hover:border-indigo-500/50 hover:bg-indigo-500/[0.04] transition-all">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand font-display">${escapeHtml(m.eyebrow)}</span>
                <h3 class="text-base font-black font-display text-slate-900 dark:text-white mt-1 group-hover:text-brand transition-colors">${escapeHtml(m.label)}</h3>
                <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1.5 leading-relaxed">${escapeHtml(m.desc)}</p>
              </div>
              <span class="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 inline-flex items-center justify-between text-xs font-bold text-brand">
                <span>${escapeHtml(m.cta)}</span>
                <span aria-hidden="true" class="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
              </span>
            </a>`).join("")}
          </div>
        </div>`;
  }

  const siblingTwoInPhase1 = twoInPhase1 && cfg.mode !== "practice-course";
  return `
        <div id="ap-sibling-paths" class="mt-6 text-left rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 shadow-xl p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 pb-4 mb-4">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-widest text-brand font-display">${escapeHtml(cfg.subject)} Formats</p>
              <h2 class="text-base sm:text-lg font-black font-display text-slate-900 dark:text-white mt-0.5">Compare or Switch ${escapeHtml(cfg.subject)} Learning Path</h2>
            </div>
            <a href="${prefix}programs/${cfg.hubFile}" class="text-xs font-bold text-brand hover:underline shrink-0">&larr; All ${escapeHtml(cfg.subject)} Options</a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3${siblingTwoInPhase1 ? " exam-paths-grid-p1-two" : ""} gap-2.5">
            ${modes.map(m => m.key === cfg.mode
              ? `<div aria-current="page" class="rounded-xl border-2 border-indigo-500/45 bg-indigo-500/[0.08] px-3.5 py-3">
                  <span class="block text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-300 font-display">Viewing Now</span>
                  <span class="block text-sm font-black font-display text-slate-900 dark:text-white mt-0.5">${escapeHtml(m.label)}</span>
                </div>`
              : `<a href="${m.href}"${(siblingTwoInPhase1 && m.phase > 1) ? ` data-phase="${m.phase}"` : ""} class="group rounded-xl border border-slate-200/85 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-950/60 px-3.5 py-3 hover:border-indigo-500/50 transition-colors flex flex-col justify-between">
                  <span class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">${escapeHtml(m.eyebrow)}</span>
                  <span class="mt-0.5 flex items-center justify-between gap-2 text-sm font-bold font-display text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                    <span>${escapeHtml(m.label)}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>`
            ).join("")}
          </div>
        </div>`;
}

function renderComingSoonPage(page) {
  const isNested = page.path.includes("/");
  const prefix = isNested ? "../" : "./";

  const crumbs = [
    `<a href="${prefix}index.html" class="hover:text-indigo-500 transition-colors">Home</a>`,
    ...page.breadcrumb.map((item, idx) => {
      const isLast = idx === page.breadcrumb.length - 1;
      const hubPath = BREADCRUMB_HUB_URLS[item];
      if (!isLast && hubPath) {
        return `<a href="${prefix}${hubPath}" class="hover:text-indigo-500 transition-colors">${escapeHtml(item)}</a>`;
      }
      return `<span class="text-slate-900 dark:text-white font-bold"${isLast ? ' aria-current="page"' : ""}>${escapeHtml(item)}</span>`;
    })
  ].join(` <span aria-hidden="true" class="text-slate-400">/</span> `);

  const examCfg = resolveExamPathConfig(page);
  const formatBadges = page.formats.length
    ? `<div class="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Available learning formats">
        ${page.formats.map(f => {
          const deferBadge = examCfg && examCfg.isHub && examCfg.practicePhase > 1 && f === "On-Demand Practice Course";
          return `<span${deferBadge ? ` data-phase="${examCfg.practicePhase}"` : ""} class="inline-flex items-center rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">${escapeHtml(f)}</span>`;
        }).join("")}
      </div>`
    : "";

  const dynamicBannerScript = page.isBookingDestination
    ? `
      <div id="qualification-summary" hidden class="mt-8 text-left rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 sm:p-6">
        <p class="text-xs font-extrabold uppercase tracking-widest text-emerald-700 dark:text-emerald-300 font-display mb-2">Details Received</p>
        <p class="text-sm text-slate-700 dark:text-zinc-200 mb-3">Thank you—online calendar booking is launching shortly. Here is a summary of what you shared:</p>
        <dl id="qualification-fields" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm"></dl>
      </div>
      <script>
        (function () {
          const params = new URLSearchParams(window.location.search);
          const entries = [
            ["Inquiring As", params.get("role")],
            ["Student Grade", params.get("grade")],
            ["Primary Goal", params.get("goal")],
            ["Preferred Format", params.get("format")],
            ["Target Start", params.get("timeline")],
            ["Contact Email", params.get("email")]
          ].filter(([, val]) => val);
          if (!entries.length) return;
          const list = document.getElementById("qualification-fields");
          const box = document.getElementById("qualification-summary");
          entries.forEach(([label, val]) => {
            const wrap = document.createElement("div");
            wrap.className = "rounded-xl bg-white/70 dark:bg-zinc-900/70 px-3 py-2 border border-emerald-500/20";
            const dt = document.createElement("dt");
            dt.className = "text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-zinc-400";
            dt.textContent = label;
            const dd = document.createElement("dd");
            dd.className = "font-bold text-slate-900 dark:text-white mt-0.5 break-words";
            dd.textContent = val;
            wrap.append(dt, dd);
            list.append(wrap);
          });
          box.hidden = false;
        })();
      </script>`
    : page.isLoginDestination
      ? `
      <div class="mt-8 rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.07] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">New to Master Your Courses?</p>
          <p class="text-sm text-slate-700 dark:text-zinc-200 mt-1">Create a free student or parent account to save diagnostic &amp; quiz progress, access courses, or follow your child’s academic progress.</p>
        </div>
        <a href="${prefix}signup.html" class="shrink-0 w-full sm:w-auto px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold transition-colors text-center">Create Free Account &rarr;</a>
      </div>`
      : page.isSignupDestination
        ? `
      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
        <div class="rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.06] p-4">
          <p class="text-sm font-black font-display text-slate-900 dark:text-white">I’m a Student</p>
          <p class="text-xs text-slate-600 dark:text-zinc-300 mt-1 leading-relaxed">Save quiz &amp; flashcard progress, take timed diagnostics, build study schedules, and access courses.</p>
        </div>
        <div class="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4">
          <p class="text-sm font-black font-display text-slate-900 dark:text-white">I’m a Parent</p>
          <p class="text-xs text-slate-600 dark:text-zinc-300 mt-1 leading-relaxed">Link to your student’s account, track mock scores &amp; weekly mastery, view session notes, and manage plans.</p>
        </div>
      </div>
      <div class="mt-3 rounded-2xl border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-zinc-900/70 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-left">
        <p class="text-xs sm:text-sm text-slate-700 dark:text-zinc-300">Already have a Student or Parent account?</p>
        <a href="${prefix}login.html" class="shrink-0 text-xs sm:text-sm font-bold text-brand hover:underline">Sign In Here &rarr;</a>
      </div>`
        : page.isSchoolsDestination
          ? `
      <div class="mt-8 rounded-2xl border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-zinc-900/70 px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-left">
        <p class="text-xs sm:text-sm text-slate-700 dark:text-zinc-300">Looking to teach 1-on-1 or lead cohorts with our faculty?</p>
        <a href="${prefix}careers.html" class="shrink-0 text-xs sm:text-sm font-bold text-brand hover:underline">Apply as a Mentor &rarr;</a>
      </div>`
          : page.isSocialDestination
      ? `<script>
          (function () {
            const channel = new URLSearchParams(window.location.search).get("platform");
            if (!channel) return;
            const label = { facebook: "Facebook", instagram: "Instagram", x: "X (Twitter)", youtube: "YouTube", tiktok: "TikTok" }[channel.toLowerCase()];
            if (label) document.getElementById("main-heading").textContent = "Master Your Courses on " + label;
          })();
        </script>`
      : "";

  const secondaryAction = `<a href="${prefix}programs/index.html" class="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 font-bold text-sm sm:text-base hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-center">Explore All Programs &rarr;</a>`;

  const bodyHtml = `
    <section class="relative overflow-hidden py-16 sm:py-24 px-6">
      <div class="max-w-3xl mx-auto relative z-10 text-center">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center justify-center gap-2">
          ${crumbs}
        </nav>

        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-6">
          <span class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" aria-hidden="true"></span>
          Coming Soon
        </div>

        <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-[1.08]">
          ${escapeHtml(page.title)}
        </h1>

        <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          ${escapeHtml(page.subtitle)}
        </p>

        ${formatBadges}
        ${dynamicBannerScript}
        ${(page.isApComparisonHub || page.isExamComparisonHub) ? renderApPathChooser(page, prefix) : ""}

        <div class="${(page.isApComparisonHub || page.isExamComparisonHub) ? "mt-6" : "mt-10"} text-left rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 shadow-xl p-6 sm:p-8">
          <div class="border-b border-slate-200/80 dark:border-white/10 pb-4 mb-5">
            <h2 class="text-sm sm:text-base font-extrabold uppercase tracking-wider font-display text-brand">
              What You’ll Find on This Page
            </h2>
          </div>
          <ul class="space-y-3">
            ${page.planned.map(item => `
              <li class="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-zinc-300">
                <svg aria-hidden="true" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                <span>${escapeHtml(item)}</span>
              </li>`).join("")}
          </ul>
        </div>
        ${(page.apMode || page.examMode) ? renderApPathChooser(page, prefix) : ""}
        ${(page.apSlug || page.examSlug) ? "" : renderSectionChildren(page, prefix)}

        <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="${prefix}index.html" class="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-bold text-sm sm:text-base hover:scale-[1.02] transition-transform shadow-lg text-center">
            &larr; Back to Homepage
          </a>
          ${secondaryAction}
        </div>
      </div>
    </section>`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@graph": [buildBreadcrumbSchema(page.path, page.breadcrumb)]
  };

  return renderSharedShell({
    prefix,
    title: page.title,
    description: page.subtitle,
    canonicalPath: page.isSocialDestination ? "" : page.path,
    noindex: true,
    jsonLd: breadcrumbSchema,
    bodyHtml
  });
}

function renderSitemapOverviewPage() {
  const groups = new Map();
  for (const page of SITEMAP_PAGES) {
    if (!groups.has(page.group)) groups.set(page.group, []);
    groups.get(page.group).push(page);
  }

  const liveInnerCount = SITEMAP_PAGES.filter(p => p.status === "live").length;
  const totalLiveCount = 1 + liveInnerCount;
  const comingSoonCount = SITEMAP_PAGES.length - liveInnerCount;

  const groupCards = [...groups.entries()].map(([groupName, pages]) => {
    const minGroupPhase = Math.min(...pages.map(p => p.phase || 1));
    return `
    <section${minGroupPhase > 1 ? ` data-phase="${minGroupPhase}"` : ""} class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-zinc-900/90 p-6 sm:p-8 shadow-sm">
      <div class="flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4 mb-5">
        <h2 class="text-xl sm:text-2xl font-black font-display tracking-tight">${escapeHtml(groupName)}</h2>
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">${pages.length} ${pages.length === 1 ? "page" : "pages"}</span>
      </div>
      <ul role="list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${pages.map(p => {
          const itemPhase = p.phase || 1;
          const phaseBadge = itemPhase === 1
            ? `<span class="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">P1</span>`
            : `<span class="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-500/15 text-slate-700 dark:text-zinc-300">P${itemPhase}</span>`;
          const badge = p.status === "live"
            ? `<span class="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Live</span>`
            : `<span class="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">Soon</span>`;
          return `
          <li${itemPhase > 1 ? ` data-phase="${itemPhase}"` : ""}>
            <a href="./${escapeHtml(p.path)}" class="group flex flex-col justify-between h-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-zinc-950/60 p-4 hover:border-indigo-500/50 hover:bg-indigo-500/[0.04] transition-all">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand transition-colors">${escapeHtml(p.title)}</span>
                  <span class="flex items-center gap-1 shrink-0">${phaseBadge}${badge}</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">${escapeHtml(p.subtitle)}</p>
              </div>
              <span class="mt-3 text-[11px] font-mono text-slate-400 dark:text-zinc-500">/${escapeHtml(publicPath(p.path))} &rarr;</span>
            </a>
          </li>`;
        }).join("")}
      </ul>
    </section>
  `;
  }).join("\n");

  const bodyHtml = `
    <section class="py-14 sm:py-20 px-6 max-w-7xl mx-auto">
      <div class="max-w-3xl mb-12">
        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-4">
          Architecture Overview
        </span>
        <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl font-black font-display tracking-tight mb-4">
          Master Your Courses — Complete Site Map
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
          Every page in the Master Your Courses platform (${SITEMAP_PAGES.length + 1} routes total: ${totalLiveCount} live pages and ${comingSoonCount} Coming Soon routes). Click any card below to inspect live pages or planned page structures.
        </p>
      </div>

      <div class="space-y-8">
        <section class="rounded-3xl border-2 border-emerald-500/30 bg-emerald-500/[0.06] p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2.5 mb-1">
                <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Live &bull; Completed</span>
                <span class="text-xs font-mono text-slate-500 dark:text-zinc-400">/</span>
              </div>
              <h2 class="text-xl sm:text-2xl font-black font-display">Homepage — Master Your Courses</h2>
              <p class="text-sm text-slate-600 dark:text-zinc-300 mt-1">Hero, By The Numbers, University Ribbon, 4-Track Interactive Programs, 6-Step Methodology, Mentors, Video Track Record, Facebook Reviews, FAQ, Qualifying Consultation Modal &amp; Footer.</p>
            </div>
            <a href="./index.html" class="shrink-0 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors text-center">Open Homepage &rarr;</a>
          </div>
        </section>

        ${groupCards}
      </div>
    </section>
  `;

  return renderSharedShell({
    prefix: "./",
    title: "Complete Visual Site Map",
    description: `Visual site map of all ${SITEMAP_PAGES.length + 1} routes across Master Your Courses.`,
    canonicalPath: "sitemap.html",
    noindex: true,
    bodyHtml
  });
}

function renderSitemapXml() {
  const lastmod = "2026-11-25";
  const excluded = new Set(["social.html", "login.html", "signup.html", "sitemap.html"]);
  const urls = [
    { loc: toCanonicalUrl("index.html"), lastmod, priority: "1.0", changefreq: "weekly" },
    ...SITEMAP_PAGES
      .filter(p => p.status === "live" && !p.noindex && !excluded.has(p.path))
      .map(p => ({
        loc: toCanonicalUrl(p.path),
        lastmod,
        priority: p.path.endsWith("index.html") || p.group === "Goal Track Hubs" ? "0.9" : "0.8",
        changefreq: p.group.startsWith("Free Resources") ? "weekly" : "monthly"
      }))
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
}

for (const retiredRel of [
  "resources.html",
  ...["amc-8-mathcounts", "aime-usamo", "fma-usapho"].flatMap(s => [
    `programs/${s}.html`,
    `programs/${s}-1-on-1.html`,
    `programs/${s}-cohort.html`,
    `programs/${s}-practice-course.html`
  ])
]) {
  rmSync(join(rootDir, retiredRel), { force: true });
}

// Clean URLs: every page is written to its public folder (about.html -> about/index.html) and all
// links are rewritten to match. See clean_urls.mjs and docs/clean-urls-developer-guide.md.
const PAGE_IDS = new Set(["index.html", "sitemap.html", ...SITEMAP_PAGES.map(p => p.path)]);
const writePage = (pagePath, html, options = {}) => {
  const target = join(rootDir, outputFile(pagePath));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, rewriteForCleanUrls(html, pagePath, { pages: PAGE_IDS, rootDir, ...options }), "utf8");
  // Remove the page's old .html file once it lives in its folder.
  if (outputFile(pagePath) !== pagePath) rmSync(join(rootDir, pagePath), { force: true });
};

for (const page of SITEMAP_PAGES) {
  const htmlOutput = page.path === "programs/index.html"
    ? renderProgramsDirectoryPage()
    : page.path === "results.html"
      ? renderResultsPage()
      : page.path === "about.html"
        ? renderAboutPage()
        : page.path === "contact.html"
          ? renderContactPage()
          : page.path === "careers.html"
            ? renderCareersPage()
            : page.path === "book-consultation.html"
              ? renderBookingPage()
            : isLegalPath(page.path)
              ? renderLegalPage(page.path)
            : page.path === REFUND_REDIRECT_PATH
              ? renderRefundRedirectPage()
            : page.path === "faq.html"
              ? renderFaqPage()
              : isAdvisorCoursePath(page.path)
                ? renderAdvisorCoursePage(page.path)
              : isTrackOverviewPath(page.path)
                ? renderTrackOverviewPage(page.path, new Map(SITEMAP_PAGES.map(p => [p.path, p])))
              : isOneOnOneServicePath(page.path)
                ? renderOneOnOneServicePage(page)
              : page.path === "programs/ap-biology.html"
                ? renderApBiologyHubPage()
                : page.path === "programs/ap-biology-cohort.html"
                  ? renderApBiologyCohortPage()
                  : page.path === "programs/ap-biology-1-on-1.html"
                    ? renderApBiologyOneOnOnePage()
                    : page.path === "programs/ap-biology-practice-course.html"
                    ? renderApBiologyPracticeCoursePage()
                    : isApBiologyProgramPage(page.path)
                    ? renderApBiologyProgramPage(page.path)
                    : page.path === "basket.html"
                ? renderBasketPage()
              : page.path === "login.html"
                ? renderLoginPage()
                : page.path === "signup.html"
                  ? renderSignupPage()
                  : renderComingSoonPage(page);
  writePage(page.path, htmlOutput);
}

const liveCount = SITEMAP_PAGES.filter(p => p.status === "live").length + 1;
writePage("sitemap.html", renderSitemapOverviewPage());

// Student dashboard: the React app, built into dashboard/ by student-dashboard/react-app/build.mjs
// (signed-in area, noindex, not in the sitemap). The site build only refreshes its phase switcher.
// See student-dashboard/README.md.
writeDashboardColorTokens();
addSwitcherToDashboardBuild(rootDir);

// The homepage is hand-written: keep its booking flow in sync with the generated one.
{
  const indexPath = join(rootDir, "index.html");
  const indexSource = readFileSync(indexPath, "utf8");
  const synced = syncBasketBlocks(syncAccountBlocks(indexSource)).replace(/<!-- consultation-flow -->[\s\S]*?<!-- \/consultation-flow -->/, () => renderConsultationFlow(""));
  if (synced === indexSource && !indexSource.includes("<!-- consultation-flow -->")) throw new Error("index.html is missing the consultation-flow markers");
  const cleaned = rewriteForCleanUrls(synced, "index.html", { pages: PAGE_IDS, rootDir });
  if (cleaned !== indexSource) writeFileSync(indexPath, cleaned, "utf8");
}
// Standalone campaign pages keep their own URLs; only their links to the site are updated.
for (const name of readdirSync(join(rootDir, "Webinar sales pages")).filter(f => f.endsWith(".html"))) {
  const rel = `Webinar sales pages/${name}`;
  const source = readFileSync(join(rootDir, rel), "utf8");
  const cleaned = rewriteForCleanUrls(source, rel, { pages: PAGE_IDS, rootDir });
  if (cleaned !== source) writeFileSync(join(rootDir, rel), cleaned, "utf8");
}
writeFileSync(join(rootDir, "sitemap.xml"), renderSitemapXml(), "utf8");
// Old file name -> new public URL for every page: the developer's redirect list and the tests' page map.
mkdirSync(join(rootDir, "docs"), { recursive: true });
writeFileSync(join(rootDir, "docs/url-map.json"), `${JSON.stringify(Object.fromEntries([...PAGE_IDS].sort().map(id => [id, `/${publicPath(id)}`])), null, 2)}\n`, "utf8");
// The server shows 404.html at whatever URL was requested, so its links are root-absolute.
writePage("404.html", renderNotFoundPage(), { absolute: true });
console.log(`Generated ${SITEMAP_PAGES.length} routes (${liveCount} live pages total) + sitemap.html + sitemap.xml + 404.html.`);
