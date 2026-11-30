const FORMATS_EXAM = ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"];

export const AP_COURSES_CATALOG = Object.freeze([
  // AP Sciences (7)
  {
    slug: "ap-biology",
    subject: "AP Biology",
    hubGroup: "AP Prep — Sciences",
    title: "AP Biology Prep",
    subtitle: "Master cellular energetics, genetics, gene expression, ecology, and data-heavy AP Bio FRQs without rote memorization.",
    unitsScope: "Units 1–8: Chemistry of Life, Cell Structure & Function, Cellular Energetics, Cell Communication & Cell Cycle, Heredity, Gene Expression, Natural Selection, and Ecology",
    examFocus: "60 stimulus-based MCQs and 6 FRQs (interpreting experimental results, graphing & conceptual analysis)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Unit 1–8 AP Biology concept roadmap & experimental FRQ rubric strategy",
      "Verified AP 5 student outcomes and specialist biology faculty"
    ]
  },
  {
    slug: "ap-chemistry",
    subject: "AP Chemistry",
    hubGroup: "AP Prep — Sciences",
    title: "AP Chemistry Prep",
    subtitle: "Build deep chemical intuition across thermodynamics, kinetics, equilibrium, acids/bases, and electrochemistry.",
    unitsScope: "Units 1–9: Atomic Structure, Compound Bonding, Intermolecular Forces, Chemical Reactions, Kinetics, Thermochemistry, Equilibrium, Acids & Bases, and Thermodynamics/Electrochemistry",
    examFocus: "60 non-trivial MCQs and 7 multi-part FRQs (3 long calculation/lab questions + 4 short particulate/conceptual questions)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Unit 1–9 AP Chemistry mastery breakdown, buffer/titration intuition & lab-analysis drills",
      "Verified AP 5 student outcomes and chemistry faculty"
    ]
  },
  {
    slug: "ap-physics-1",
    subject: "AP Physics 1",
    hubGroup: "AP Prep — Sciences",
    title: "AP Physics 1 Prep",
    subtitle: "Conquer algebra-based mechanics, rotational dynamics, energy, momentum, oscillations, and fluids from first principles.",
    unitsScope: "Units 1–8: Kinematics, Force & Translational Dynamics, Work/Energy/Power, Linear Momentum, Torque & Rotational Dynamics, Rotational Energy/Momentum, Oscillations, and Fluids",
    examFocus: "40 MCQs and 4 updated College Board FRQs (Mathematical Routines, Translation Between Representations, Experimental Design & Qualitative/Quantitative Translation)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "First-principles mechanics & fluids intuition plus all 4 updated AP Physics 1 FRQ archetypes",
      "Verified AP 5 student outcomes and physics faculty"
    ]
  },
  {
    slug: "ap-physics-2",
    subject: "AP Physics 2",
    hubGroup: "AP Prep — Sciences",
    title: "AP Physics 2 Prep",
    subtitle: "Master thermodynamics, electric circuits, electromagnetism, optics, waves, and modern physics with total clarity.",
    unitsScope: "Units 9–15: Thermodynamics, Electric Force/Field/Potential, Electric Circuits, Magnetism & Electromagnetism, Geometric Optics, Waves/Sound/Physical Optics, and Modern Physics",
    examFocus: "40 MCQs and 4 updated FRQs covering circuit modeling, field representations, experimental design, and QQT",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Complete AP Physics 2 curriculum roadmap & multi-representation FRQ training",
      "Verified AP 5 student outcomes and physics faculty"
    ]
  },
  {
    slug: "ap-physics-c-mechanics",
    subject: "AP Physics C: Mechanics",
    hubGroup: "AP Prep — Sciences",
    title: "AP Physics C: Mechanics Prep",
    subtitle: "Calculus-based kinematics, Newton’s laws, differential equations of motion, rotation, and gravitation engineered for a 5.",
    unitsScope: "Units 1–7: Kinematics, Newton’s Laws, Work/Energy/Power, Systems of Particles & Linear Momentum, Rotation, Oscillations, and Gravitation",
    examFocus: "40 calculus-based MCQs and 4 FRQs (symbolic derivations, differential equations, linearized lab graphs & QQT)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Calculus-integrated physics problem-solving framework & derivation FRQ drills",
      "Verified AP 5 student outcomes and engineering/physics faculty"
    ]
  },
  {
    slug: "ap-physics-c-em",
    subject: "AP Physics C: E&M",
    hubGroup: "AP Prep — Sciences",
    title: "AP Physics C: Electricity & Magnetism Prep",
    subtitle: "Turn Gauss’s Law, electric potential, RC/RL circuits, magnetic induction, and Maxwell’s equations into strengths.",
    unitsScope: "Units 8–13: Electric Charges/Fields/Gauss’s Law, Electric Potential, Conductors & Capacitors, Electric Circuits (RC), Magnetic Fields & Biot-Savart/Ampère, and Electromagnetic Induction (RL/LC & Maxwell)",
    examFocus: "40 calculus-based MCQs and 4 FRQs emphasizing 3D symmetry flux/line integrals and transient differential circuits",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "3D symmetry integrals, transient RC/RL/LC differential equations & E&M FRQ simulations",
      "Verified AP 5 student outcomes and physics faculty"
    ]
  },
  {
    slug: "ap-environmental-science",
    subject: "AP Environmental Science",
    hubGroup: "AP Prep — Sciences",
    title: "AP Environmental Science (APES) Prep",
    subtitle: "Connect ecosystems, earth systems, energy math, pollution models, and solution-design FRQs for a confident 5.",
    unitsScope: "Units 1–9: Ecosystems, Biodiversity, Populations, Earth Systems, Land & Water Use, Energy Resources, Atmospheric/Aquatic/Terrestrial Pollution, and Global Change",
    examFocus: "80 MCQs and 3 FRQs (Design an Investigation, Analyze an Environmental Problem + Propose a Solution with Calculations)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Unit 1–9 APES synthesis, dimensional-analysis energy calculations & FRQ rubric precision",
      "Verified AP 5 student outcomes and environmental science mentors"
    ]
  },

  // AP Math & Computer Science (6)
  {
    slug: "ap-precalculus",
    subject: "AP Precalculus",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Precalculus Prep",
    subtitle: "Build rock-solid function modeling across polynomial, rational, exponential, logarithmic, trigonometric, and polar functions.",
    unitsScope: "Units 1–4: Polynomial & Rational Functions, Exponential & Logarithmic Functions, Trigonometric & Polar Functions, and Parametric/Vector/Matrix Functions",
    examFocus: "40 MCQs (Part A non-calculator + Part B graphing calculator) and 4 modeling/symbolic FRQs",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Calculator & non-calculator modeling fluency that sets students up for AP Calculus BC & 790+ SAT Math",
      "Verified AP 5 student outcomes and mathematics faculty"
    ]
  },
  {
    slug: "ap-calculus-ab",
    subject: "AP Calculus AB",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Calculus AB Prep",
    subtitle: "Understand limits, derivatives, optimization, accumulation integrals, and differential equations visually and analytically.",
    unitsScope: "Units 1–8: Limits & Continuity, Differentiation Rules, Composite/Implicit/Inverse Derivatives, Contextual & Analytical Applications, Integration & Accumulation, Differential Equations, and Area/Volume",
    examFocus: "45 MCQs and 6 FRQs (2 graphing-calculator + 4 non-calculator across rate-in/rate-out, particle motion, Riemann tables & slope fields)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Calculator & non-calculator AP Calculus AB FRQ archetypes and justification wording",
      "Verified AP 5 student outcomes and quantitative faculty"
    ]
  },
  {
    slug: "ap-calculus-bc",
    subject: "AP Calculus BC",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Calculus BC Prep",
    subtitle: "Excel in integration techniques, parametric/polar/vector calculus, Euler’s method, and Taylor/Maclaurin series.",
    unitsScope: "Units 1–10: Full Calculus AB foundation plus Integration by Parts/Partial Fractions/Improper Integrals, Euler’s & Logistic Models, Parametric/Polar/Vector Calculus, and Infinite Series (Taylor/Maclaurin & Lagrange Error)",
    examFocus: "45 MCQs and 6 FRQs (including polar area/arc-length, vector motion, and Question 6 Taylor series)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Complete AB + BC mastery with series convergence & Taylor polynomial FRQ6 fluency",
      "Verified AP 5 student outcomes and quantitative faculty"
    ]
  },
  {
    slug: "ap-statistics",
    subject: "AP Statistics",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Statistics Prep",
    subtitle: "Master probability distributions, experimental design, confidence intervals, hypothesis tests, and Investigative Task FRQ6.",
    unitsScope: "Units 1–9: One- & Two-Variable Data, Collecting Data, Probability & Random Variables, Sampling Distributions, and Inference for Proportions, Means, Chi-Square & Slopes",
    examFocus: "40 MCQs and 6 FRQs (5 structured inference/design questions + the 25%-weighted Investigative Task Question 6)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Exact rubric communication templates (STATE-PLAN-DO-CONCLUDE) & Question 6 strategy",
      "Verified AP 5 student outcomes and statistics faculty"
    ]
  },
  {
    slug: "ap-computer-science-a",
    subject: "AP Computer Science A",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Computer Science A (Java) Prep",
    subtitle: "Write clean, bug-free Java across object-oriented design, arrays, ArrayLists, 2D arrays, inheritance, and recursion.",
    unitsScope: "Object-Oriented Java Curriculum: Primitive Types, Using Objects, Boolean & Control Flow, Iteration, Writing Classes, Arrays, ArrayList, 2D Arrays, Inheritance, and Recursion/Searching/Sorting",
    examFocus: "40 code-tracing MCQs and 4 handwritten/typed Java coding FRQs (Methods & Control Structures, Class Design, Array/ArrayList & 2D Array)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Hands-on Java FRQ coding, edge-case discipline & fast nested-loop code tracing",
      "Verified AP 5 student outcomes and CS mentors"
    ]
  },
  {
    slug: "ap-computer-science-principles",
    subject: "AP Computer Science Principles",
    hubGroup: "AP Prep — Math & Computer Science",
    title: "AP Computer Science Principles (CSP) Prep",
    subtitle: "Ace algorithmic logic, pseudocode tracing, networks, data systems, and your Create Performance Task written responses.",
    unitsScope: "Big Ideas 1–5: Creative Development, Data & Binary/Compression, Algorithms & Programming (lists, procedures, simulations), Computer Systems & Networks, and Impact of Computing",
    examFocus: "70 end-of-course MCQs (including multi-select) plus the Create Performance Task code project & timed written-response prompts",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Create Performance Task architecture & written-response prep + College Board pseudocode fluency",
      "Verified AP 5 student outcomes and CS mentors"
    ]
  },

  // AP Economics, English & Humanities (9)
  {
    slug: "ap-microeconomics",
    subject: "AP Microeconomics",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP Microeconomics Prep",
    subtitle: "Master supply & demand elasticity, cost curves, perfect competition, monopoly, game theory, and factor markets.",
    unitsScope: "Units 1–6: Basic Economic Concepts, Supply & Demand/Elasticity, Production/Cost & Perfect Competition, Imperfect Competition (Monopoly, Oligopoly & Game Theory), Factor Markets, and Market Failure",
    examFocus: "60 MCQs and 3 graph-intensive FRQs (1 long side-by-side firm/market FRQ + 2 short graph/game-theory FRQs)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Precision graph-drawing & deadweight-loss shading drills for every market structure",
      "Verified AP 5 student outcomes and economics faculty"
    ]
  },
  {
    slug: "ap-macroeconomics",
    subject: "AP Macroeconomics",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP Macroeconomics Prep",
    subtitle: "Connect AD-AS, fiscal & monetary policy, reserve banking, Phillips curves, and foreign exchange markets with precision.",
    unitsScope: "Units 1–6: Economic Indicators & Business Cycle, National Income & Price Determination (AD-AS & Multipliers), Financial Sector (Ample/Limited Reserves), Long-Run Consequences (Phillips Curve & Debt), and Open Economy/FX",
    examFocus: "60 MCQs and 3 multi-graph FRQs linking AD-AS, Money/Reserve Markets, Loanable Funds, Phillips Curve, and Foreign Exchange",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Multi-graph macroeconomic shock tracing & updated Ample-Reserves monetary policy mastery",
      "Verified AP 5 student outcomes and economics faculty"
    ]
  },
  {
    slug: "ap-psychology",
    subject: "AP Psychology",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP Psychology Prep",
    subtitle: "Master biological bases of behavior, cognition, development, clinical psychology, and the updated research-design FRQs.",
    unitsScope: "Units 1–5 (Updated College Board Framework): Biological Bases of Behavior, Cognition, Development & Learning, Social Psychology & Personality, and Mental & Physical Health",
    examFocus: "75 research- & scenario-driven MCQs and 2 new FRQs: Article Analysis Question (AAQ) and Evidence-Based Question (EBQ)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Updated AAQ & EBQ research-methodology essays plus active-recall concept mastery",
      "Verified AP 5 student outcomes and psychology mentors"
    ]
  },
  {
    slug: "ap-english-language",
    subject: "AP English Language",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP English Language & Composition Prep",
    subtitle: "Write sophisticated Synthesis, Rhetorical Analysis, and Argument essays while sharpening timed reading comprehension.",
    unitsScope: "Rhetorical Situation, Claims & Evidence, Reasoning & Organization, and Style across non-fiction speeches, letters, journalism, and policy arguments",
    examFocus: "45 Reading & Writing/Revision MCQs and 3 6-point essays (Synthesis, Rhetorical Analysis & Argument)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Line-of-reasoning & sophistication point workshops across all 3 AP Lang essays",
      "Verified AP 5 student outcomes and humanities mentors"
    ]
  },
  {
    slug: "ap-english-literature",
    subject: "AP English Literature",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP English Literature & Composition Prep",
    subtitle: "Analyze complex poetry, prose fiction, and literary argument under timed exam pressure with clear analytical structure.",
    unitsScope: "Short Fiction, Poetry, and Longer Fiction/Drama—analyzing character complexity, setting, structure, narration, figurative language, and literary interpretation",
    examFocus: "55 close-reading MCQs and 3 6-point analytical essays (Poetry Analysis, Prose Fiction Analysis & Literary Argument)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Defensible thesis, textual embedding & literary complexity coaching for all 3 FRQs",
      "Verified AP 5 student outcomes and literature mentors"
    ]
  },
  {
    slug: "ap-us-history",
    subject: "AP U.S. History",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP U.S. History (APUSH) Prep",
    subtitle: "Connect Periods 1–9 through causal historical reasoning and master Stimulus MCQs, SAQs, DBQs, and LEQs.",
    unitsScope: "Periods 1–9 (1491–Present): Colonial North America, Revolution & Constitution, Early Republic, Civil War & Reconstruction, Gilded Age, World Wars, Cold War & Contemporary America",
    examFocus: "55 primary/secondary stimulus MCQs, 3 Short-Answer Questions (SAQs), 1 7-point DBQ, and 1 6-point LEQ",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "HIPP document sourcing, contextualization & 7-point DBQ / 6-point LEQ rubric mastery",
      "Verified AP 5 student outcomes and history mentors"
    ]
  },
  {
    slug: "ap-world-history",
    subject: "AP World History",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP World History: Modern Prep",
    subtitle: "Synthesize global networks, empires, revolutions, and 20th-century shifts from 1200 CE to the present.",
    unitsScope: "Units 1–9 (c. 1200–Present): Global Tapestry, Networks of Exchange, Land-Based & Maritime Empires, Revolutions, Industrialization, Global Conflict, Cold War/Decolonization, and Globalization",
    examFocus: "55 stimulus MCQs, 3 SAQs, 1 7-point Document-Based Question (DBQ), and 1 6-point Long Essay Question (LEQ)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Cross-regional comparison, causation & continuity-and-change (CCOT) essay frameworks",
      "Verified AP 5 student outcomes and history mentors"
    ]
  },
  {
    slug: "ap-us-government",
    subject: "AP U.S. Government",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP U.S. Government & Politics Prep",
    subtitle: "Command foundational documents, landmark Supreme Court cases, quantitative data analysis, and Argument Essays.",
    unitsScope: "Units 1–5: Foundations of American Democracy, Branches of Government, Civil Liberties & Civil Rights, American Political Ideologies, and Political Participation",
    examFocus: "55 MCQs and 4 FRQs (Concept Application, Quantitative Analysis, SCOTUS Comparison across 15 required cases & Argument Essay using 9 foundational documents)",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Complete 15-SCOTUS-case & 9-foundational-document synthesis plus Argument Essay drills",
      "Verified AP 5 student outcomes and government mentors"
    ]
  },
  {
    slug: "ap-human-geography",
    subject: "AP Human Geography",
    hubGroup: "AP Prep — Economics, English & Humanities",
    title: "AP Human Geography Prep",
    subtitle: "Build top-tier AP exam habits across population, culture, political geography, agriculture, and urban spatial models.",
    unitsScope: "Units 1–7: Thinking Geographically, Population & Migration, Cultural Patterns, Political Patterns, Agriculture & Rural Land-Use, Cities & Urban Land-Use, and Industrial/Economic Development",
    examFocus: "60 map/table/stimulus MCQs and 3 7-point multi-part FRQs testing spatial models and scale analysis",
    planned: [
      "Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course",
      "Spatial models, map/data stimulus fluency & structured 7-point FRQ writing for 9th/10th graders",
      "Verified AP 5 student outcomes and geography mentors"
    ]
  }
]);

const PHASE_2_AP_SLUGS = new Set([
  "ap-physics-2",
  "ap-environmental-science",
  "ap-precalculus",
  "ap-computer-science-principles",
  "ap-english-language",
  "ap-english-literature",
  "ap-human-geography"
]);

export function getApCoursePhase(slug) {
  return PHASE_2_AP_SLUGS.has(slug) ? 2 : 1;
}

export function getApPracticeCoursePhase(slug) {
  return slug === "ap-biology" ? 1 : 2;
}

export const AP_HUB_BY_SLUG = Object.freeze(
  Object.fromEntries(AP_COURSES_CATALOG.map(course => [course.slug, { ...course, phase: getApCoursePhase(course.slug) }]))
);

export const AP_BREADCRUMB_HUB_URLS = Object.freeze(
  Object.fromEntries(AP_COURSES_CATALOG.map(course => [course.subject, `programs/${course.slug}.html`]))
);

export function buildApHubAndDeliveryPages() {
  const hubPages = AP_COURSES_CATALOG.map(course => ({
    path: `programs/${course.slug}.html`,
    ...(course.slug === "ap-biology" ? { status: "live" } : {}),
    phase: getApCoursePhase(course.slug),
    group: course.hubGroup,
    breadcrumb: ["Programs", "AP Prep", course.subject],
    title: course.title,
    subtitle: course.subtitle,
    formats: FORMATS_EXAM,
    apSlug: course.slug,
    isApComparisonHub: true,
    planned: course.planned
  }));

  const oneOnOnePages = AP_COURSES_CATALOG.map(course => ({
    path: `programs/${course.slug}-1-on-1.html`,
    ...(course.slug === "ap-biology" ? { status: "live" } : {}),
    phase: getApCoursePhase(course.slug),
    group: "AP Prep — 1-on-1 Mentorship",
    breadcrumb: ["Programs", "AP Prep", course.subject, "1-on-1 Mentorship"],
    title: `1-on-1 ${course.subject} Mentorship`,
    subtitle: `Private, syllabus-matched coaching for ${course.subject}—built to raise your in-class semester grade and earn a 5 in May.`,
    formats: ["1-on-1 Mentorship"],
    apSlug: course.slug,
    apMode: "1-on-1",
    planned: [
      `Custom diagnostic & weekly 1-on-1 pacing across ${course.unitsScope}`,
      `Targeted coaching on ${course.examFocus} plus your school teacher’s upcoming quizzes, labs, and unit tests`,
      "Deliberate mentor matching, between-session Q&A support, and regular parent progress updates"
    ]
  }));

  const cohortPages = AP_COURSES_CATALOG.map(course => ({
    path: `programs/${course.slug}-cohort.html`,
    ...(course.slug === "ap-biology" ? { status: "live" } : {}),
    phase: getApCoursePhase(course.slug),
    group: "AP Prep — Live Group Cohorts",
    breadcrumb: ["Programs", "AP Prep", course.subject, "Live Group Cohort"],
    title: `Live ${course.subject} Group Cohort`,
    subtitle: `Structured weekly small-group classes for ${course.subject} combining first-principles instruction, live FRQ workshops, and mock exams.`,
    formats: ["Live Group Cohort"],
    apSlug: course.slug,
    apMode: "cohort",
    planned: [
      `Week-by-week live cohort syllabus covering ${course.unitsScope}`,
      `Interactive problem-solving workshops & rubric grading for ${course.examFocus}`,
      "Capped small-group seat counts, full session recordings, and proctored spring mock exams"
    ]
  }));

  const practicePages = AP_COURSES_CATALOG.map(course => ({
    path: `programs/${course.slug}-practice-course.html`,
    ...(course.slug === "ap-biology" ? { status: "live" } : {}),
    phase: getApPracticeCoursePhase(course.slug),
    group: "AP Prep — On-Demand Practice Courses",
    breadcrumb: ["Programs", "AP Prep", course.subject, "Practice Course"],
    title: `On-Demand ${course.subject} Practice Course`,
    subtitle: `24/7 self-paced exam-calibrated question bank, concept breakdowns, and full-length mock tests for ${course.subject}.`,
    formats: ["On-Demand Practice Course"],
    apSlug: course.slug,
    apMode: "practice-course",
    planned: [
      `Unit-by-unit practice sets & checkpoints across ${course.unitsScope}`,
      `Step-by-step first-principles explanations modeled on ${course.examFocus}`,
      "Instant self-serve enrollment, mastery tracking, and timed AP exam simulations"
    ]
  }));

  return [...hubPages, ...oneOnOnePages, ...cohortPages, ...practicePages];
}
