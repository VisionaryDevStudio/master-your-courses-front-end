const FORMATS_EXAM = ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"];

export const COMPETITION_EXAMS_CATALOG = Object.freeze([
  {
    slug: "amc-8",
    hubFile: "amc-8.html",
    subject: "AMC 8",
    shortLabel: "AMC 8",
    categoryGroup: "Competition Prep — Math",
    title: "AMC 8 Prep",
    subtitle: "Build creative counting, number theory, Euclidean geometry, and algebraic problem-solving speed for the 40-minute MAA AMC 8.",
    unitsScope: "creative counting & probability, primes & modular number theory, plane & coordinate geometry, and non-routine algebraic logic",
    examFocus: "40-minute, 25-question no-calculator MAA AMC 8 pacing for Honor Roll (Top 5%) and Distinguished Honor Roll (Top 1%)",
    planned: [
      "Side-by-side comparison of 1-on-1 AMC 8 Mentorship, Live AMC 8 Group Cohort, and On-Demand AMC 8 Practice Course",
      "Problems 1–15 speed lock + Problems 16–25 Distinguished Honor Roll (Top 1%) problem-solving roadmap",
      "Timed 40-minute January AMC 8 mock simulations and topic-by-topic error analysis"
    ]
  },
  {
    slug: "mathcounts",
    hubFile: "mathcounts.html",
    subject: "MATHCOUNTS",
    shortLabel: "MATHCOUNTS",
    categoryGroup: "Competition Prep — Math",
    title: "MATHCOUNTS Competition Prep",
    subtitle: "Dedicated middle-school training across Sprint, Target, Team, and Countdown rounds from School and Chapter through State and Nationals.",
    unitsScope: "fast mental arithmetic & number sense, multi-step geometric & algebraic modeling, probability/combinatorics, and strategic calculator fluency",
    examFocus: "no-calculator 40-minute Sprint speed, calculator-enabled 6-minute Target pairs, Team round coordination, and head-to-head Countdown buzzer agility",
    planned: [
      "Side-by-side comparison of 1-on-1 MATHCOUNTS Mentorship, Live MATHCOUNTS Cohort, and On-Demand MATHCOUNTS Practice Course",
      "Round-specific strategy across Sprint (30Q), Target (4 pairs w/ calculator), Team (10Q), and Countdown rounds",
      "School → Chapter → State → National progression benchmarks across the February–May season"
    ]
  },
  {
    slug: "amc-10",
    hubFile: "amc-10.html",
    subject: "AMC 10",
    shortLabel: "AMC 10",
    categoryGroup: "Competition Prep — Math",
    title: "AMC 10 Prep",
    subtitle: "Master non-routine algebra, synthetic & coordinate geometry, combinatorics, and number theory to qualify for the AIME in 9th or 10th grade.",
    unitsScope: "Olympiad-style algebra, synthetic & coordinate geometry, Stars-and-Bars / inclusion-exclusion combinatorics, and Diophantine / modular number theory",
    examFocus: "75-minute AMC 10A & 10B pacing—locking in Problems 1–15 accuracy while solving Problems 16–25 to clear the AIME qualification cutoff",
    planned: [
      "Side-by-side comparison of 1-on-1 AMC 10 Mentorship, Live AMC 10 Group Cohort, and On-Demand AMC 10 Practice Course",
      "Problems 1–15 accuracy lock + Problems 16–25 AIME-cutoff breakthroughs across November AMC 10A & 10B",
      "Expected-value blank (+1.5) vs. solve (+6) decision strategy and historical AIME cutoff benchmarks"
    ]
  },
  {
    slug: "amc-12",
    hubFile: "amc-12.html",
    subject: "AMC 12",
    shortLabel: "AMC 12",
    categoryGroup: "Competition Prep — Math",
    title: "AMC 12 Prep",
    subtitle: "Command complex numbers, trigonometry, logarithms, polynomials, 3D geometry, and advanced combinatorics for AIME & Honor Roll of Distinction.",
    unitsScope: "complex numbers & roots of unity, trigonometric identities, logarithms, polynomials (Vieta’s formulas), 3D geometry, and advanced combinatorics & number theory",
    examFocus: "75-minute AMC 12A & 12B expected-value pacing to clear AIME qualification and Honor Roll of Distinction cutoffs",
    planned: [
      "Side-by-side comparison of 1-on-1 AMC 12 Mentorship, Live AMC 12 Group Cohort, and On-Demand AMC 12 Practice Course",
      "AMC 12-exclusive toolkit: complex plane geometry, De Moivre’s theorem, trig telescoping & advanced polynomials",
      "November AMC 12A & 12B timed mock simulation cycles and 100+ / Distinction score roadmaps"
    ]
  },
  {
    slug: "aime",
    hubFile: "aime.html",
    subject: "AIME",
    shortLabel: "AIME",
    categoryGroup: "Competition Prep — Math",
    title: "AIME (American Invitational Mathematics Exam) Prep",
    subtitle: "Conquer multi-step 3-hour AIME I & II integer problems (000–999) to maximize your USA(J)MO / USAMO qualification index.",
    unitsScope: "multi-step integer-answer synthesis across Vieta/roots-of-unity algebra, triangle/circle power & 3D geometry, recursive/generating-function combinatorics, and LTE/CRT number theory",
    examFocus: "3-hour, 15-problem (000–999) February AIME I & AIME II stamina—converting Problems 1–9 cleanly and breaking into Problems 10–15",
    planned: [
      "Side-by-side comparison of 1-on-1 AIME Mentorship, Live AIME Intensive Cohort, and On-Demand AIME Practice Course",
      "3-hour pacing & verification tactics to eliminate computational slips on integer answers (000–999)",
      "AMC + 10 × AIME index planning for USAJMO and USAMO qualification"
    ]
  },
  {
    slug: "usamo",
    hubFile: "usamo.html",
    subject: "USA(J)MO & USAMO",
    shortLabel: "USA(J)MO & USAMO",
    categoryGroup: "Competition Prep — Math",
    title: "USA(J)MO & USAMO Olympiad Proof Prep",
    subtitle: "Rigorous Olympiad theorem discovery and 7-point essay proof writing across algebra, geometry, number theory, and combinatorics.",
    unitsScope: "projective, inversion & spiral-similarity geometry, Olympic inequalities & functional equations, extremal/invariant combinatorics, and quadratic-reciprocity / p-adic number theory",
    examFocus: "two-day, 9-hour (6-problem) USAJMO and USAMO essay proof construction, lemma architecture, and 7-point grading rubrics",
    planned: [
      "Side-by-side comparison of 1-on-1 Olympiad Proof Mentorship, Live Proof Seminar Cohort, and On-Demand Olympiad Proof Course",
      "Line-by-line 7-point rubric grading so students earn full credit and avoid partial-credit gaps",
      "Structured proof archetypes across Day 1 & Day 2 USAJMO, USAMO, and MOP-level problem sets"
    ]
  },
  {
    slug: "waterloo-cemc-contests",
    hubFile: "waterloo-cemc-contests.html",
    subject: "Waterloo / CEMC Contests",
    shortLabel: "Waterloo / CEMC",
    categoryGroup: "Competition Prep — Math",
    title: "Waterloo / CEMC Math Contests Prep",
    subtitle: "Targeted preparation for University of Waterloo’s Gauss, Pascal, Cayley, Fermat, Fryer, Galois, Hypatia, and Euclid contests.",
    unitsScope: "University of Waterloo CEMC Gauss (Grades 7–8), Pascal/Cayley/Fermat (Grades 9–11), Fryer/Galois/Hypatia written contests, and Grade 12 Euclid problem sets",
    examFocus: "Part C multi-step breakthroughs and full-credit written Euclid / FGH solutions formatted for CEMC Honour Roll & Waterloo admissions distinction",
    planned: [
      "Side-by-side comparison of 1-on-1 Waterloo / Euclid Mentorship, Live CEMC Cohort, and On-Demand Waterloo Practice Course",
      "Euclid & Fryer/Galois/Hypatia full-solution written proof grading and CEMC Honour Roll benchmarks",
      "Pascal, Cayley & Fermat Part B/C multi-step accuracy and Canadian / international contest timelines"
    ]
  },
  {
    slug: "fma-physics",
    hubFile: "fma-physics.html",
    subject: "F=ma Physics Exam",
    shortLabel: "F=ma Physics",
    categoryGroup: "Competition Prep — Science & CS Olympiads",
    title: "F=ma Physics Exam Prep (Round 1)",
    subtitle: "High-speed classical mechanics mastery—rotational dynamics, orbital motion, oscillations, fluids, and dimensional intuition—to qualify for USAPhO.",
    unitsScope: "kinematics, non-inertial frames, momentum/energy conservation, rigid-body rotation, gravitation, simple harmonic oscillations, fluid statics/dynamics, and error/dimensional analysis",
    examFocus: "75-minute, 25-question February F=ma multiple-choice exam speed—clearing the ~14–16+ cutoff to advance to the USAPhO Semifinal",
    planned: [
      "Side-by-side comparison of 1-on-1 F=ma Mentorship, Live F=ma Mechanics Cohort, and On-Demand F=ma Practice Course",
      "Mechanics-only syllabus tailored for strong AP Physics 1 & AP Physics C: Mechanics students",
      "Symmetry, limiting-case, conserved-quantity, and small-angle shortcuts that save minutes per problem"
    ]
  },
  {
    slug: "usapho-physics-olympiad",
    hubFile: "usapho-physics-olympiad.html",
    subject: "USAPhO",
    shortLabel: "USAPhO Physics Olympiad",
    categoryGroup: "Competition Prep — Science & CS Olympiads",
    title: "USAPhO (USA Physics Olympiad Semifinal) Prep",
    subtitle: "Calculus-based Olympiad derivations across mechanics, electromagnetism, thermodynamics, relativity, and waves for USAPhO medalists.",
    unitsScope: "calculus-based analytical mechanics, Maxwell’s equations & circuits, kinetic theory & thermodynamic cycles, relativistic four-vectors/kinematics, physical optics, and modern physics",
    examFocus: "3-hour April USAPhO Part A & Part B long-form free-response derivations toward Honorable Mention, Bronze, Silver, Gold, and Physics Camp",
    planned: [
      "Side-by-side comparison of 1-on-1 USAPhO Mentorship, Live USAPhO Semifinal Seminar, and On-Demand USAPhO Derivation Course",
      "Bridging the post-F=ma gap into university-level E&M (Purcell/Morin), thermodynamics, and special relativity",
      "3-hour multi-part derivation pacing and partial-credit mathematical presentation"
    ]
  },
  {
    slug: "usnco-chemistry-olympiad",
    hubFile: "usnco-chemistry-olympiad.html",
    subject: "USNCO",
    shortLabel: "USNCO Chemistry Olympiad",
    categoryGroup: "Competition Prep — Science & CS Olympiads",
    title: "USNCO Chemistry Olympiad Prep",
    subtitle: "Excel on USNCO Local and National exams across physical, inorganic, organic, analytical, and laboratory chemistry.",
    unitsScope: "chemical thermodynamics, kinetics, equilibrium, electrochemistry, molecular orbital & coordination chemistry, organic mechanisms/synthesis, and laboratory experimental design",
    examFocus: "ACS Local Section Exam qualification and USNCO National Exam Part I (60 MCQs), Part II (8 free-response problem sets), and Part III lab reasoning",
    planned: [
      "Side-by-side comparison of 1-on-1 USNCO Mentorship, Live USNCO Cohort, and On-Demand USNCO Practice Course",
      "Local Exam MCQ mastery & National Part I / Part II FRQ problem sets beyond standard AP Chemistry",
      "Atkins / Clayden-level physical & organic chemistry deep dives plus experimental lab design strategy"
    ]
  },
  {
    slug: "usabo-biology-olympiad",
    hubFile: "usabo-biology-olympiad.html",
    subject: "USABO",
    shortLabel: "USABO Biology Olympiad",
    categoryGroup: "Competition Prep — Science & CS Olympiads",
    title: "USABO Biology Olympiad Prep",
    subtitle: "Go beyond Campbell Biology into university-level physiology, biochemistry, genetics, plant biology, and biosystematics.",
    unitsScope: "Campbell Biology mastery plus university-level Lehninger biochemistry, Alberts cell biology, human & plant physiology, genetics/population modeling, and biosystematics",
    examFocus: "50-minute USABO Open Exam experimental vignettes and 120-minute Semifinal multi-select (Parts A/B) & short-response synthesis (Part C)",
    planned: [
      "Side-by-side comparison of 1-on-1 USABO Mentorship, Live USABO Cohort, and On-Demand USABO Practice Course",
      "Structured reading & retention roadmap from Campbell Biology into specialized biochemistry, plant anatomy, and physiology texts",
      "Experimental blot/graph interpretation, pedigree & Hardy-Weinberg speed calculations, and Semifinal multi-select drills"
    ]
  },
  {
    slug: "usaco-computing-olympiad",
    hubFile: "usaco-computing-olympiad.html",
    subject: "USACO",
    shortLabel: "USACO",
    categoryGroup: "Competition Prep — Science & CS Olympiads",
    title: "USACO Computing Olympiad Prep",
    subtitle: "Promote cleanly from Bronze to Silver, Gold, and Platinum with algorithmic problem-solving in C++, Java, or Python.",
    unitsScope: "simulation, greedy & sorting (Bronze); prefix sums, two pointers, binary search on the answer & DFS/BFS (Silver); dynamic programming, shortest paths, DSU & trees (Gold); segment trees & advanced graph algorithms (Platinum)",
    examFocus: "4-hour December, January, February, and US Open contest windows—passing all hidden test cases within strict O(N) / O(N log N) time and memory bounds",
    planned: [
      "Side-by-side comparison of 1-on-1 USACO Mentorship, Live Division Group Cohort, and On-Demand USACO Practice Course",
      "Division-by-division promotion roadmaps (Bronze → Silver → Gold → Platinum) in C++, Java, or Python",
      "4-hour contest stress-testing, edge-case generation, and runtime complexity optimization"
    ]
  }
]);

export const COMPETITION_HUB_BY_SLUG = Object.freeze(
  Object.fromEntries(COMPETITION_EXAMS_CATALOG.map(contest => [contest.slug, contest]))
);

export const COMPETITION_BREADCRUMB_HUB_URLS = Object.freeze(
  Object.fromEntries(COMPETITION_EXAMS_CATALOG.map(contest => [contest.subject, `programs/${contest.hubFile}`]))
);

export function buildCompetitionHubAndDeliveryPages() {
  const trackOverview = {
    path: "programs/competition-prep.html",
    phase: 2,
    group: "Goal Track Hubs",
    breadcrumb: ["Programs", "Competition Prep"],
    title: "Competition & Olympiad Prep Overview",
    subtitle: "Deep first-principles problem-solving and proof training across 12 national Math, Science, and Computing contests—from AMC 8, MATHCOUNTS, and F=ma to AIME, USAMO, USAPhO, USNCO, USABO, and USACO.",
    formats: FORMATS_EXAM,
    planned: [
      "Annual Olympiad calendar & qualification pipelines (AMC 8 & MATHCOUNTS, AMC 10/12 → AIME → USAMO, F=ma → USAPhO, USNCO, USABO, USACO divisions)",
      "How 1-on-1 Olympiad Mentorship, Live Seminar Cohorts, and On-Demand Problem-Set Courses fit each student’s starting round",
      "Direct paths into all 12 Contest Comparison Hubs with diagnostic placement by prior contest scores"
    ]
  };

  const examHubs = COMPETITION_EXAMS_CATALOG.map(contest => ({
    path: `programs/${contest.hubFile}`,
    phase: 2,
    group: contest.categoryGroup,
    breadcrumb: ["Programs", "Competition Prep", contest.subject],
    title: contest.title,
    subtitle: contest.subtitle,
    formats: FORMATS_EXAM,
    examSlug: contest.slug,
    examHubFile: contest.hubFile,
    examSubject: contest.subject,
    isExamComparisonHub: true,
    planned: contest.planned
  }));

  const deliveryPages = COMPETITION_EXAMS_CATALOG.flatMap(contest => [
    {
      path: `programs/${contest.slug}-1-on-1.html`,
      phase: 2,
      group: `${contest.categoryGroup} — Dedicated Formats`,
      breadcrumb: ["Programs", "Competition Prep", contest.subject, "1-on-1 Mentorship"],
      title: `1-on-1 ${contest.shortLabel} Mentorship`,
      subtitle: `Private Olympiad coaching for ${contest.subject} tailored to your prior contest scores, target cutoff, and proof or algorithmic blind spots.`,
      formats: ["1-on-1 Mentorship"],
      examSlug: contest.slug,
      examHubFile: contest.hubFile,
      examSubject: contest.subject,
      examMode: "1-on-1",
      planned: [
        `Diagnostic placement & custom contest-season roadmap across ${contest.unitsScope}`,
        `1-on-1 problem-solving, proof/code critique, and pacing reviews built around ${contest.examFocus}`,
        "Curated weekly past-contest problem sets, post-mock debriefs, and parent progress updates"
      ]
    },
    {
      path: `programs/${contest.slug}-cohort.html`,
      phase: 2,
      group: `${contest.categoryGroup} — Dedicated Formats`,
      breadcrumb: ["Programs", "Competition Prep", contest.subject, "Live Group Cohort"],
      title: `Live ${contest.shortLabel} Group Cohort`,
      subtitle: `Small-group weekly Olympiad seminars for ${contest.subject} paced to official national contest dates with live problem dissection and proctored mocks.`,
      formats: ["Live Group Cohort"],
      examSlug: contest.slug,
      examHubFile: contest.hubFile,
      examSubject: contest.subject,
      examMode: "cohort",
      planned: [
        `Structured weekly seminar syllabus covering ${contest.unitsScope}`,
        `Live interactive problem-solving clinics & mock debriefs targeting ${contest.examFocus}`,
        "Upcoming Fall, Winter & Spring contest-window cohorts, session recordings, and graded weekly problem sets"
      ]
    },
    {
      path: `programs/${contest.slug}-practice-course.html`,
      phase: 2,
      group: `${contest.categoryGroup} — Dedicated Formats`,
      breadcrumb: ["Programs", "Competition Prep", contest.subject, "Practice Course"],
      title: `On-Demand ${contest.shortLabel} Practice Course`,
      subtitle: `24/7 self-paced Olympiad problem sets, topic walkthroughs, and timed mock contests for ${contest.subject}.`,
      formats: ["On-Demand Practice Course"],
      examSlug: contest.slug,
      examHubFile: contest.hubFile,
      examSubject: contest.subject,
      examMode: "practice-course",
      planned: [
        `Difficulty-tiered problem banks & first-principles topic modules across ${contest.unitsScope}`,
        `Full-length timed mock contests & step-by-step solution/proof walkthroughs modeled on ${contest.examFocus}`,
        "Instant self-serve enrollment with topic mastery and cutoff readiness tracking"
      ]
    }
  ]);

  return { trackOverview, examHubs, deliveryPages };
}
