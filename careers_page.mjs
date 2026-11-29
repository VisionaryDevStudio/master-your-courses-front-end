import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { CONTACT_DETAILS, buildCareersPageGraph } from "./seo_schemas.mjs";

/**
 * Optional JSON form endpoint (e.g. Web3Forms, Formspree, or backend API URL).
 * Leave empty ("") while static to use the structured application packet + 1-click Gmail / Mail / Copy flow;
 * set to an HTTPS URL to submit directly via fetch() with AbortSignal.timeout(10000).
 */
export const MENTOR_APPLICATION_ENDPOINT = "";

export const MENTOR_SPECIALTY_OPTIONS = [
  {
    id: "spec-ap-sciences",
    value: "AP Sciences (Biology, Chemistry, Physics 1/2/C, Environmental Science)",
    label: "AP Sciences",
    detail: "AP Biology, Chemistry, Physics 1, Physics C & Environmental Science",
  },
  {
    id: "spec-ap-math-cs",
    value: "AP Math & Computer Science (Calculus AB/BC, Statistics, Precalculus, CS A/Principles)",
    label: "AP Math & Computer Science",
    detail: "AP Calculus AB/BC, Statistics, Precalculus & Computer Science A",
  },
  {
    id: "spec-ap-humanities",
    value: "AP Economics, Psychology, English & History",
    label: "AP Econ, English & History",
    detail: "AP Micro/Macroeconomics, Psychology, U.S./World History, Gov & English",
  },
  {
    id: "spec-sat-act",
    value: "Digital SAT, PSAT / National Merit & ACT",
    label: "Digital SAT, PSAT & ACT",
    detail: "Adaptive SAT Reading & Writing, Desmos Math & ACT 34–36 prep"
  },
  {
    id: "spec-math-olympiad",
    value: "Math Competitions (AMC 8/10/12, AIME, USAMO, Waterloo CEMC)",
    label: "Math Competitions & Olympiads",
    detail: "AMC 8/10/12, MATHCOUNTS, AIME, USA(J)MO & Waterloo Euclid"
  },
  {
    id: "spec-sci-cs-olympiad",
    value: "Science & Computing Olympiads (F=ma, USAPhO, USNCO, USABO, USACO)",
    label: "Science & CS Olympiads",
    detail: "F=ma, USAPhO, USNCO Chemistry, USABO Biology & USACO"
  },
  {
    id: "spec-ib-university",
    value: "IB Diploma (HL/SL) & University STEM Tutoring",
    label: "IB Diploma & University STEM",
    detail: "IB Math/Sciences (HL & SL), Multivariable Calc, Linear Algebra & Orgo"
  },
  {
    id: "spec-prehealth-research",
    value: "MCAT, DAT, STEM Research & Selective Admissions",
    label: "MCAT, DAT & Research Advising",
    detail: "MCAT, DAT, Regeneron STS / ISEF research papers & admissions"
  }
];

export const OPEN_MENTOR_ROLES = [
  {
    id: "role-ap-physics",
    title: "AP Physics 1, 2 & Physics C Mentor",
    department: "ap",
    departmentLabel: "AP Sciences",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-ap-sciences",
    starterCourses: "AP Physics 1, AP Physics 2 & AP Physics C (Mechanics / E&M)",
    whatYouTeach:
      "Help high school students build real intuition for mechanics, rotation, circuits, and calculus-based E&M across school exams and May AP prep.",
    idealBackground:
      "Certified AP Physics teacher, Physics or Engineering MSc/PhD, or experienced physics tutor comfortable teaching live with a stylus."
  },
  {
    id: "role-ap-chem-bio",
    title: "AP Chemistry & AP Biology Mentor",
    department: "ap",
    departmentLabel: "AP Sciences",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-ap-sciences",
    starterCourses: "AP Chemistry & AP Biology",
    whatYouTeach:
      "Walk students through equilibrium, thermodynamics, acid-base buffers, cellular energetics, genetics, and data-heavy AP free-response questions.",
    idealBackground:
      "Certified AP Science teacher, AP Reader, Chemistry or Biology graduate researcher, or MD/DMD graduate."
  },
  {
    id: "role-ap-math",
    title: "AP Calculus AB/BC & AP Statistics Mentor",
    department: "ap",
    departmentLabel: "AP Mathematics",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-ap-math-cs",
    starterCourses: "AP Calculus AB, AP Calculus BC, AP Precalculus & AP Statistics",
    whatYouTeach:
      "Teach limits, derivatives, integration, series, polar/parametric calculus, and AP Statistics inference problems step by step without shortcuts.",
    idealBackground:
      "Certified AP Math teacher, Math or Statistics graduate instructor, or experienced calculus and statistics tutor."
  },
  {
    id: "role-ap-cs",
    title: "AP Computer Science A & Principles Mentor",
    department: "ap",
    departmentLabel: "AP Computer Science",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-ap-math-cs",
    starterCourses: "AP Computer Science A (Java) & AP CS Principles",
    whatYouTeach:
      "Teach object-oriented Java, arrays and ArrayLists, 2D arrays, recursion, code tracing, and writing clean AP free-response code.",
    idealBackground:
      "AP CS teacher, university CS teaching assistant or lecturer, or software engineer with experience teaching high schoolers."
  },
  {
    id: "role-amc-aime",
    title: "AMC 8/10/12, AIME & USAMO Math Coach",
    department: "amc-math",
    departmentLabel: "AMC & Math Olympiads",
    formats: "1-on-1 & Group Cohorts",
    commitment: "Year-Round & Contest Season",
    specialtyId: "spec-math-olympiad",
    starterCourses: "AMC 8, AMC 10/12, AIME, USAMO & Waterloo Euclid",
    whatYouTeach:
      "Work with contest students on combinatorics, number theory, geometry, non-routine algebra, AIME pacing, and Olympiad proof writing.",
    idealBackground:
      "Past AIME / USAMO / CMO qualifier, Putnam scorer, Waterloo Euclid honor roll, or experienced contest math coach."
  },
  {
    id: "role-fma-usapho",
    title: "F=ma & USAPhO Physics Olympiad Coach",
    department: "fma-olympiad",
    departmentLabel: "Physics Olympiad",
    formats: "1-on-1 & Group Cohorts",
    commitment: "Fall / Winter / Spring",
    specialtyId: "spec-sci-cs-olympiad",
    starterCourses: "F=ma Exam & USAPhO Physics Olympiad",
    whatYouTeach:
      "Train students on fast, accurate F=ma mechanics problem-solving, conservation arguments, and calculus-based USAPhO derivations.",
    idealBackground:
      "USAPhO Semifinalist or Medalist, IPhO / CAP camp alum, or Physics MSc/PhD with Olympiad coaching experience."
  },
  {
    id: "role-usnco-usabo-usaco",
    title: "USNCO, USABO & USACO Olympiad Mentor",
    department: "fma-olympiad",
    departmentLabel: "Science & CS Olympiads",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-sci-cs-olympiad",
    starterCourses: "USNCO Chemistry, USABO Biology, or USACO Computing Olympiad",
    whatYouTeach:
      "Coach national-level physical and organic chemistry (USNCO), advanced biology and physiology (USABO), or C++/Python algorithms (USACO).",
    idealBackground:
      "National Olympiad semifinalist or finalist, USACO Gold/Platinum competitor, or PhD/MD researcher in the field."
  },
  {
    id: "role-ap-humanities",
    title: "AP Economics, Psychology, History & English Mentor",
    department: "ap",
    departmentLabel: "AP Econ & Humanities",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-ap-humanities",
    starterCourses: "AP Micro/Macroeconomics, AP Psychology, APUSH/World History & AP English",
    whatYouTeach:
      "Help students master micro and macro graphs, AP Psychology research-design questions, DBQ and LEQ essays, and AP English writing.",
    idealBackground:
      "Certified AP Economics, History, or English teacher, AP Reader, or graduate instructor with strong writing feedback skills."
  },
  {
    id: "role-sat-ib-prehealth",
    title: "Digital SAT, ACT, IB Diploma & MCAT/DAT Instructor",
    department: "sat-ib-prehealth",
    departmentLabel: "SAT, IB & Pre-Health",
    formats: "1-on-1 & Group Cohorts",
    commitment: "3 to 20+ Hours a Week",
    specialtyId: "spec-sat-act",
    starterCourses: "Digital SAT / ACT, IB Diploma (HL/SL), or MCAT / DAT",
    whatYouTeach:
      "Coach Digital SAT Reading/Writing and Desmos Math, ACT timing, IB HL/SL exam papers and IAs, or MCAT and DAT science passages.",
    idealBackground:
      "99th-percentile test scorer, experienced IB teacher or examiner, or MD/DMD/PhD pre-health instructor."
  }
];

export const MENTOR_FAQS = [
  {
    question: "Do I need a state or provincial teaching certificate to become a mentor?",
    answer:
      "No. We hire both certified classroom teachers and uncertified subject specialists. Certified teachers, AP Readers, and IB Examiners know school syllabi and grading rubrics inside out, while PhD/MSc researchers, doctors, university instructors, and Olympiad medalists bring deep subject mastery. Just mark your status on the form so we match you well."
  },
  {
    question: "Why do you ask for a 5 to 8 minute YouTube teaching video?",
    answer:
      "Resumes and degrees tell us what you know, while five minutes at a whiteboard shows how you actually explain things to a student. Watching a short Unlisted YouTube lesson lets us see your pacing, board work, and how clearly you break down a tough topic."
  },
  {
    question: "Where do mentors need to be located?",
    answer:
      "Mentors must live in the United States or Canada. All classes are live online, so you can teach from home anywhere in either country. Afternoon, evening, and weekend availability is especially helpful."
  },
  {
    question: "What happens after I submit my application and video?",
    answer:
      "Our academic team watches every video and reviews applications within 3 to 5 business days. If it looks like a strong fit, we’ll invite you to a 25-minute video interview where we also confirm the pay rate for your role. From there, we run a standard background check, get you set up on our platform, and match you with students."
  },
  {
    question: "How are mentors paid?",
    answer:
      "Rates are role-based: they depend on the format (1-on-1, group cohort, or on-demand course content), the subject level, and your experience and credentials. We confirm your exact rate in the faculty interview, before you commit. Mentors are paid every two weeks, as employees or contractors depending on where they are located. Rates cover scheduled teaching time. Hosting live webinars for students and parents is paid separately, and prep or other work is paid only when it is set out separately in your contract."
  }
];

export function renderCareersPage() {
  const title = "Become a Mentor";
  const description =
    "Remote mentor jobs across the U.S. & Canada teaching AP, SAT/ACT, AMC, Olympiad, IB or MCAT/DAT. 3 to 20+ hours a week, paid every two weeks.";

  const jsonLd = buildCareersPageGraph({
    routePath: "careers.html",
    breadcrumb: ["Become a Mentor"],
    title: "Become a Mentor at Master Your Courses",
    description,
    faqs: MENTOR_FAQS
  });

  const extraHeadCss = `
    .mentor-app-control {
      font: inherit;
      font-size: max(1rem, 1em);
      min-block-size: 3rem;
      box-sizing: border-box;
    }
    textarea.mentor-app-control {
      min-block-size: 7.5rem;
      line-height: 1.55;
    }
    @media (pointer: coarse) {
      .mentor-app-control {
        min-block-size: 3.25rem;
      }
      textarea.mentor-app-control {
        min-block-size: 8.25rem;
      }
    }

    select.mentor-app-control {
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 0.95rem center;
      padding-inline-end: 2.75rem;
    }
    .dark select.mentor-app-control {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    }

    /* Accessible custom choice cards for radios & multi-select checkboxes */
    .mentor-choice-wrap {
      position: relative;
    }
    .mentor-choice-input {
      position: absolute;
      inset: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      pointer-events: none;
      margin: 0;
    }
    .mentor-choice-label {
      cursor: pointer;
      user-select: none;
      min-block-size: 3.1rem;
      border: 1.5px solid rgb(203 213 225 / 0.95);
      background: rgb(248 250 252 / 0.85);
      transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
    }
    .dark .mentor-choice-label {
      border-color: rgb(148 163 184 / 0.2);
      background: #060b17;
    }
    .mentor-choice-label:hover {
      border-color: rgb(99 102 241 / 0.5);
    }
    .mentor-choice-indicator {
      width: 1.15rem;
      height: 1.15rem;
      border: 1.5px solid rgb(100 116 139 / 0.55);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background-color 150ms ease, border-color 150ms ease;
    }
    .mentor-choice-indicator--radio {
      border-radius: 9999px;
    }
    .mentor-choice-indicator--check {
      border-radius: 0.375rem;
    }
    .mentor-choice-indicator svg {
      opacity: 0;
      transform: scale(0.75);
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .mentor-choice-input:checked + .mentor-choice-label {
      border-color: #4f46e5;
      background: rgb(99 102 241 / 0.08);
      box-shadow: 0 4px 14px -4px rgb(79 70 229 / 0.18);
    }
    .dark .mentor-choice-input:checked + .mentor-choice-label {
      border-color: #818cf8;
      background: rgb(99 102 241 / 0.16);
      box-shadow: 0 6px 18px -4px rgb(0 0 0 / 0.45);
    }
    .mentor-choice-input:checked + .mentor-choice-label .mentor-choice-indicator {
      background-color: #4f46e5;
      border-color: #4f46e5;
      color: #ffffff;
    }
    .dark .mentor-choice-input:checked + .mentor-choice-label .mentor-choice-indicator {
      background-color: #6366f1;
      border-color: #6366f1;
    }
    .mentor-choice-input:checked + .mentor-choice-label .mentor-choice-indicator svg {
      opacity: 1;
      transform: scale(1);
    }
    .mentor-choice-input:focus-visible + .mentor-choice-label {
      outline: 2px solid #4f46e5;
      outline-offset: 2px;
    }

    /* Deferred field validation (:user-invalid + .user-invalid-fallback) */
    .mentor-field .error-msg,
    .mentor-fieldset-group .group-error-msg {
      display: none;
    }
    .mentor-field :is(:user-invalid, .user-invalid-fallback) {
      border-color: #dc2626 !important;
      background-color: rgb(239 68 68 / 0.05);
    }
    .dark .mentor-field :is(:user-invalid, .user-invalid-fallback) {
      border-color: #f87171 !important;
      background-color: rgb(239 68 68 / 0.09);
    }
    .mentor-field :is(:user-valid, .user-valid-fallback):not([type="tel"]):not([type="url"]) {
      border-color: rgb(16 185 129 / 0.55);
    }
    .mentor-field:has(:is(:user-invalid, .user-invalid-fallback)) .error-msg {
      display: flex;
    }
    .mentor-fieldset-group[data-group-invalid="true"] .group-error-msg {
      display: flex;
    }
    .mentor-fieldset-group[data-group-invalid="true"] .mentor-choice-label {
      border-color: rgb(239 68 68 / 0.65);
    }

    /* Open roles: swipe row on phones without a visible scrollbar */
    .roles-rail {
      /* contains the visually-hidden button text so it cannot widen the page */
      position: relative;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
    }
    .roles-rail::-webkit-scrollbar {
      display: none;
    }

    /* Guard [hidden] against Tailwind CDN display classes */
    .open-role-card[hidden],
    #selected-role-banner[hidden],
    #mentor-confirmation-panel[hidden],
    #mentor-application-form[hidden],
    #mentor-youtube-preview[hidden],
    #mentor-youtube-embed-stage[hidden],
    #mentor-submit-error[hidden],
    #mentor-direct-delivery-actions[hidden] {
      display: none !important;
    }

    /* Open-role filter radio pills */
    .role-filter-option {
      position: relative;
      flex-shrink: 0;
    }
    .role-filter-radio {
      position: absolute;
      inset: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      pointer-events: none;
      margin: 0;
    }
    .role-filter-label {
      cursor: pointer;
      user-select: none;
      min-block-size: 2.5rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      border: 1.5px solid rgb(203 213 225 / 0.95);
      background: #ffffff;
      color: #334155;
      font-size: 0.8125rem;
      font-weight: 700;
      transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
    }
    .dark .role-filter-label {
      border-color: rgb(148 163 184 / 0.2);
      background: #0b1222;
      color: #d4d4d8;
    }
    .role-filter-label:hover {
      border-color: rgb(99 102 241 / 0.55);
    }
    .role-filter-radio:checked + .role-filter-label {
      background: #4f46e5;
      border-color: #4f46e5;
      color: #ffffff;
    }
    .dark .role-filter-radio:checked + .role-filter-label {
      background: #6366f1;
      border-color: #818cf8;
      color: #ffffff;
    }
    .role-filter-radio:focus-visible + .role-filter-label {
      outline: 2px solid #4f46e5;
      outline-offset: 2px;
    }

    #main-heading,
    main section h2,
    main section h3 {
      text-wrap: balance;
    }
    main section p,
    main section li,
    main section dd {
      text-wrap: pretty;
    }
    .dark .mentor-app-control:focus-visible {
      background-color: #0a1324;
    }
    /* Internal release controls are not part of the public careers experience. */
    #phase-switcher-dock {
      display: none !important;
    }

    .mentor-faq-item summary {
      list-style: none;
    }
    .mentor-faq-item summary::-webkit-details-marker {
      display: none;
    }
    .mentor-faq-item[open] .mentor-faq-chevron {
      transform: rotate(180deg);
    }
  `;

  const bodyHtml = `
    <!-- Hero & Faculty Value Proposition -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
          <a href="./index.html" class="hover:text-brand transition-colors">Home</a>
          <span aria-hidden="true" class="text-slate-400">/</span>
          <span class="text-slate-900 dark:text-white font-bold" aria-current="page">Become a Mentor</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div class="lg:col-span-7">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-5">
              <span class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              Remote Teaching Roles &bull; U.S. &amp; Canada
            </span>

            <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl lg:text-[3.35rem] font-black font-display tracking-tight leading-[1.08] text-slate-950 dark:text-white">
              Teach Motivated Students in Your Subject Specialty
            </h1>

            <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
              We’re looking for certified teachers, graduate researchers, doctors, and Olympiad medalists who explain hard material clearly and enjoy working with driven students. You focus on teaching your subject; our team handles student matching, course materials, scheduling, and parent communication.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="#open-roles"
                class="min-h-[48px] px-7 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-black font-display text-sm sm:text-base shadow-lg inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>View Open Roles</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <a
                href="#mentor-application-section"
                class="min-h-[48px] px-6 py-3.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/85 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Jump to Application Form</span>
              </a>
            </div>
          </div>

          <!-- Faculty Bench Highlight Card -->
          <div class="lg:col-span-5">
            <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-navy-950 text-white p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div class="relative z-10 space-y-5">
                <div class="flex items-center gap-3">
                  <div class="flex -space-x-2.5 shrink-0">
                    <img src="./mentors/zoey.png" alt="Zoey, 2025–26 National Virtual Teacher of the Year" width="44" height="44" loading="lazy" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-navy-950 bg-navy-800" />
                    <img src="./mentors/Dr.piri.jpg" alt="Dr. Hossein Piri, UBC Killam Teaching Award recipient" width="44" height="44" loading="lazy" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-navy-950 bg-navy-800" />
                    <img src="./mentors/sherri.png" alt="Dr. Sherri Sadr, UBC Doctor of Dental Medicine" width="44" height="44" loading="lazy" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-navy-950 bg-navy-800" />
                  </div>
                  <div>
                    <p class="text-xs font-extrabold uppercase tracking-widest text-indigo-300 font-display">Who You’ll Teach Alongside</p>
                    <p class="text-sm font-bold text-white mt-0.5">Teachers, Researchers &amp; Doctors</p>
                  </div>
                </div>

                <p class="text-sm text-zinc-300 leading-relaxed">
                  Our team includes certified AP and IB teachers, a 2025–26 National Virtual Teacher of the Year, a UBC Killam Teaching Award recipient, researchers, and clinicians teaching high school and university students across North America.
                </p>

                <dl class="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
                  <div class="rounded-2xl bg-white/[0.05] border border-white/10 p-3.5">
                    <dt class="text-zinc-400 font-semibold">Format</dt>
                    <dd class="text-white font-black font-display text-sm mt-0.5">100% Live Online</dd>
                  </div>
                  <div class="rounded-2xl bg-white/[0.05] border border-white/10 p-3.5">
                    <dt class="text-zinc-400 font-semibold">Schedule</dt>
                    <dd class="text-emerald-400 font-black font-display text-sm mt-0.5">3&nbsp;to&nbsp;20+ Hours&nbsp;a&nbsp;Week</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- 4 Mentor Pillars -->
        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-navy-900 p-6 shadow-sm">
            <span class="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center mb-3.5">
              <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>
            </span>
            <h2 class="text-base leading-snug font-black font-display text-slate-950 dark:text-white">One Subject Specialty</h2>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              You only teach the courses and exam levels in your specialty, matched with students whose goals fit your background.
            </p>
          </article>

          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-navy-900 p-6 shadow-sm">
            <span class="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center mb-3.5">
              <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
            </span>
            <h2 class="text-base leading-snug font-black font-display text-slate-950 dark:text-white">Course Materials Ready to Use</h2>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Use our unit videos, worked examples, practice banks, and mock exams instead of writing worksheets from scratch.
            </p>
          </article>

          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-navy-900 p-6 shadow-sm">
            <span class="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center mb-3.5">
              <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </span>
            <h2 class="text-base leading-snug font-black font-display text-slate-950 dark:text-white">Set Weekly Hours</h2>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Pick recurring afternoon, evening, or weekend blocks that fit around your school, research, or clinical schedule.
            </p>
          </article>

          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-navy-900 p-6 shadow-sm">
            <span class="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center mb-3.5">
              <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
            <h2 class="text-base leading-snug font-black font-display text-slate-950 dark:text-white">1-on-1, Cohorts &amp; Courseware</h2>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Teach 1-on-1 students, lead live group cohorts, help write on-demand course materials, or host live webinars.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Current Open Mentor Roles -->
    <section id="open-roles" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div class="max-w-2xl">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-widest font-display mb-4">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true"></span>
              Actively Hiring &bull; Remote Across the U.S. &amp; Canada
            </span>
            <h2 class="text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display tracking-tight leading-[1.1] text-slate-950 dark:text-white">
              Current Open Mentor Roles
            </h2>
            <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
              Select an open position across AP courses, AMC &amp; AIME math competitions, F=ma &amp; science Olympiads, or standardized test prep to pre-fill your application below.
            </p>
          </div>

          <search aria-label="Filter open mentor positions by subject area">
            <form id="open-roles-filter-form" class="flex flex-wrap items-center gap-2">
              <div class="role-filter-option">
                <input type="radio" id="role-filter-all" name="role_department" value="all" class="role-filter-radio" checked />
                <label for="role-filter-all" class="role-filter-label">All Open Roles (${OPEN_MENTOR_ROLES.length})</label>
              </div>
              <div class="role-filter-option">
                <input type="radio" id="role-filter-ap" name="role_department" value="ap" class="role-filter-radio" />
                <label for="role-filter-ap" class="role-filter-label">AP Courses</label>
              </div>
              <div class="role-filter-option">
                <input type="radio" id="role-filter-amc" name="role_department" value="amc-math" class="role-filter-radio" />
                <label for="role-filter-amc" class="role-filter-label">AMC, AIME &amp; Math</label>
              </div>
              <div class="role-filter-option">
                <input type="radio" id="role-filter-fma" name="role_department" value="fma-olympiad" class="role-filter-radio" />
                <label for="role-filter-fma" class="role-filter-label">F=ma &amp; Olympiads</label>
              </div>
              <div class="role-filter-option">
                <input type="radio" id="role-filter-sat" name="role_department" value="sat-ib-prehealth" class="role-filter-radio" />
                <label for="role-filter-sat" class="role-filter-label">SAT, IB &amp; Pre-Health</label>
              </div>
            </form>
          </search>
        </div>

        <div id="open-roles-grid" class="roles-rail flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 pb-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
          ${OPEN_MENTOR_ROLES.map(role => `
          <article
            id="${escapeHtml(role.id)}"
            data-role-card
            data-role-department="${escapeHtml(role.department)}"
            class="open-role-card shrink-0 w-[86%] sm:w-[60%] md:w-auto snap-start rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 shadow-sm hover:border-indigo-500/45 transition-colors flex flex-col md:grid md:grid-rows-subgrid md:row-span-4 md:gap-0"
          >
            <header class="space-y-2.5">
              <span class="inline-flex text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-display">
                ${escapeHtml(role.departmentLabel)}
              </span>
              <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white leading-snug">
                ${escapeHtml(role.title)}
              </h3>
              <p class="text-[13px] font-semibold text-slate-500 dark:text-zinc-400">
                ${escapeHtml(role.formats)}${role.commitment !== "3 to 20+ Hours a Week" ? ` &bull; ${escapeHtml(role.commitment)}` : ""}
              </p>
            </header>

            <div class="mt-5 pt-5 border-t border-slate-200/80 dark:border-white/10 text-sm">
              <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">What You’ll Teach</p>
              <p class="mt-1.5 text-slate-700 dark:text-zinc-300 leading-relaxed">${escapeHtml(role.whatYouTeach)}</p>
            </div>
            <div class="mt-4 text-sm">
              <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">Strong Fit</p>
              <p class="mt-1.5 text-slate-600 dark:text-zinc-400 leading-relaxed">${escapeHtml(role.idealBackground)}</p>
            </div>

            <footer class="mt-auto md:mt-0 pt-6 flex items-end">
              <button
                type="button"
                data-apply-role="${escapeHtml(role.id)}"
                data-role-title="${escapeHtml(role.title)}"
                data-specialty-id="${escapeHtml(role.specialtyId)}"
                data-starter-courses="${escapeHtml(role.starterCourses)}"
                class="w-full min-h-[44px] px-4 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.03] text-slate-900 dark:text-white hover:bg-slate-950 hover:border-slate-950 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-slate-950 text-sm font-extrabold font-display inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Apply for This Role<span class="visually-hidden">: ${escapeHtml(role.title)}</span></span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </footer>
          </article>`).join("")}
        </div>

      </div>
    </section>

    <!-- Who Thrives Here, Selection Process & Pay -->
    <section id="hiring-process" class="surface-hero surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-sm h-full">
          <span class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">
            What We Look For
          </span>
          <h2 class="mt-1 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">
            Who Teaches Best With Us
          </h2>
          <ul role="list" class="mt-4 space-y-3 text-sm text-slate-700 dark:text-zinc-300">
            <li class="flex items-start gap-2.5">
              <svg aria-hidden="true" class="w-4 h-4 text-emerald-500 shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span><strong>Real mastery of your subject:</strong> Certified AP or IB teachers, graduate STEM researchers, medical or dental graduates, and strong exam or Olympiad scorers.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <svg aria-hidden="true" class="w-4 h-4 text-emerald-500 shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span><strong>Clear, patient explanations:</strong> You can spot where a student’s understanding broke down and walk them through it step by step without rushing.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <svg aria-hidden="true" class="w-4 h-4 text-emerald-500 shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span><strong>A reliable online setup:</strong> Stable internet, clear audio, and a tablet or stylus for writing math and science work live on screen.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <svg aria-hidden="true" class="w-4 h-4 text-emerald-500 shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span><strong>Reliability:</strong> Showing up on time, staying organized, and writing brief session notes so parents stay in the loop.</span>
            </li>
          </ul>
        </div>
        <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-sm h-full">
          <span class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">
            Hiring Process
          </span>
          <h2 class="mt-1 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">
            3 Simple Steps to Join
          </h2>
          <ol class="mt-4 space-y-4 text-sm">
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">1</span>
              <div>
                <p class="font-bold text-slate-900 dark:text-white">Application &amp; YouTube Demo</p>
                <p class="text-[13px] text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed">Reviewed by our academic team within 3 to 5 business days.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">2</span>
              <div>
                <p class="font-bold text-slate-900 dark:text-white">25-Minute Video Interview</p>
                <p class="text-[13px] text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed">A straightforward conversation about your background, how you teach, your schedule, and the pay rate for your role.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">3</span>
              <div>
                <p class="font-bold text-slate-900 dark:text-white">Onboarding &amp; Student Matching</p>
                <p class="text-[13px] text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed">Standard background check, platform setup, and matching with students in your specialty.</p>
              </div>
            </li>
          </ol>
        </div>
        </div>

        <!-- Pay & Terms: how pay works, without quoting role-specific rates -->
        <div class="mt-6 rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Pay &amp; Terms</span>
            <h2 class="mt-1 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">How Mentor Pay Works</h2>
            <p class="mt-2 text-[13px] font-semibold text-slate-700 dark:text-zinc-300 leading-relaxed">Your exact rate is confirmed in the faculty interview, before you commit.</p>
          </div>
          <dl class="contents">
            <div class="md:border-l md:pl-6 border-slate-200/80 dark:border-white/10 max-md:pt-5 max-md:border-t">
              <dt class="font-bold text-slate-900 dark:text-white">Role-based rates</dt>
              <dd class="mt-1 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">Set by the format (1-on-1, group cohort, or on-demand), the subject level, and your experience and credentials.</dd>
            </div>
            <div class="lg:border-l lg:pl-6 border-slate-200/80 dark:border-white/10 max-md:pt-5 max-md:border-t md:max-lg:pt-5 md:max-lg:border-t">
              <dt class="font-bold text-slate-900 dark:text-white">Paid every two weeks</dt>
              <dd class="mt-1 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">As an employee or a contractor, depending on where you are located.</dd>
            </div>
            <div class="md:border-l md:pl-6 border-slate-200/80 dark:border-white/10 max-md:pt-5 max-md:border-t md:max-lg:pt-5 md:max-lg:border-t">
              <dt class="font-bold text-slate-900 dark:text-white">What rates cover</dt>
              <dd class="mt-1 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">Scheduled teaching time. Hosting live webinars is paid separately, and prep or other work is paid only when your contract lists it separately.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- YouTube Teaching Demo Instructions -->
    <section id="youtube-demo-guide" class="surface-indigo surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div>
          <div class="rounded-[2rem] border border-indigo-500/25 bg-white dark:bg-navy-900 p-6 sm:p-10 shadow-[0_30px_60px_-34px_rgb(15_23_42/0.35)]">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-200/80 dark:border-white/10">
              <div>
                <span class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">
                  Teaching Demo Guide
                </span>
                <h2 class="mt-1 text-2xl sm:text-3xl lg:text-[2.25rem] font-black font-display tracking-tight leading-tight text-slate-950 dark:text-white">
                  How to Record Your YouTube Teaching Video
                </h2>
              </div>
              <span class="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold font-display">
                5–8 Minutes &bull; Unlisted Link
              </span>
            </div>

            <p class="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
              Every application includes a <strong>5 to 8 minute teaching video uploaded to YouTube</strong>. Don’t worry about editing or production value: just record your screen on Zoom, Loom, or a tablet as if you were explaining a tough problem to one student.
            </p>

            <ol class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <li class="flex items-start gap-3.5 rounded-2xl border border-slate-200/85 dark:border-white/10 bg-slate-50/80 dark:bg-navy-950 p-5">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">1</span>
                <div>
                  <h3 class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white">Pick One Challenging Topic From Your Subject</h3>
                  <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    Choose one concept or multi-step problem with real substance, such as torque or circuits in AP Physics, buffer titrations in AP Chemistry, an AP Biology data FRQ, Taylor series in Calculus BC, an AMC 10/12 problem, or an SAT or MCAT passage.
                  </p>
                </div>
              </li>

              <li class="flex items-start gap-3.5 rounded-2xl border border-slate-200/85 dark:border-white/10 bg-slate-50/80 dark:bg-navy-950 p-5">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">2</span>
                <div>
                  <h3 class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white">Work It Out Live on a Whiteboard</h3>
                  <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    Briefly introduce yourself and the course, then write and diagram step by step on a digital whiteboard or tablet (or mark up a passage for humanities) instead of reading pre-made slides. Keeping your camera on in the corner is helpful if you’re comfortable with it.
                  </p>
                </div>
              </li>

              <li class="flex items-start gap-3.5 rounded-2xl border border-slate-200/85 dark:border-white/10 bg-slate-50/80 dark:bg-navy-950 p-5">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">3</span>
                <div>
                  <h3 class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white">Point Out Where Students Usually Slip Up</h3>
                  <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    Mention a common mistake students make on that problem (like a sign error, unit mix-up, bad assumption, or missed rubric point) and how you teach them to avoid it.
                  </p>
                </div>
              </li>

              <li class="flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.1] p-5">
                <span class="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0 mt-0.5">4</span>
                <div>
                  <h3 class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white">Upload to YouTube as “Unlisted” (Not Private)</h3>
                  <p class="mt-1 text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                    In YouTube Studio, set visibility to <strong>Unlisted</strong> (so only people with the link can watch and it won’t show up in search) or <strong>Public</strong>. Do <strong>not</strong> choose <strong>Private</strong>, or our team won’t be able to open it. Paste your link in Part 4 below to check playback.
                  </p>
                </div>
              </li>
            </ol>
          </div>

        </div>

      </div>
    </section>

    <!-- 5-Part Mentor Application Form -->
    <section id="mentor-application-section" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-4xl mx-auto px-6">
        <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div class="pb-6 mb-8 border-b border-slate-200/80 dark:border-white/10">
            <span class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">
              Mentor Application
            </span>
            <h2 id="mentor-form-heading" class="mt-1 text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
              Apply to Teach With Master Your Courses
            </h2>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
              Complete the five sections below, including your Unlisted YouTube teaching demo. Fields marked with <span class="text-danger font-bold">*</span> are required.
            </p>
          </div>

          <form
            id="mentor-application-form"
            aria-labelledby="mentor-form-heading"
            action="careers.html"
            method="POST"
            data-endpoint="${escapeHtml(MENTOR_APPLICATION_ENDPOINT)}"
            class="space-y-10"
            novalidate
          >
            <!-- Honeypot field hidden from keyboard & assistive tech -->
            <div aria-hidden="true" class="visually-hidden">
              <label for="mentor-company-url">Leave this field blank</label>
              <input type="text" id="mentor-company-url" name="company_website" tabindex="-1" autocomplete="off" />
            </div>

            <input type="hidden" id="mentor-applied-role" name="applied_role" value="" />

            <!-- Selected Open Role Banner -->
            <div id="selected-role-banner" hidden class="hidden rounded-2xl border border-indigo-500/35 bg-indigo-500/[0.07] dark:bg-indigo-500/[0.14] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white inline-flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
                </span>
                <div class="min-w-0">
                  <p class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 font-display">Applying For Position</p>
                  <p id="selected-role-title" class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white truncate"></p>
                </div>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <a href="#open-roles" class="text-xs font-bold text-brand hover:underline">Switch role &uarr;</a>
                <button
                  type="button"
                  id="clear-selected-role"
                  class="text-xs font-bold text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            <!-- PART 1: Personal Details & Location -->
            <div class="space-y-5">
              <div class="flex items-center gap-3 pb-2.5 border-b border-slate-200/70 dark:border-white/10">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">1</span>
                <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Personal Details &amp; Location</h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="mentor-field flex flex-col gap-1.5 sm:col-span-2">
                  <label for="mentor-name" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Full Name <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="mentor-name"
                    name="full_name"
                    autocomplete="name"
                    enterkeyhint="next"
                    maxlength="100"
                    required
                    data-error="mentor-name-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-name-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please enter your full name.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-email" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Email Address <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <span id="mentor-email-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Format: name@example.com</span>
                  <input
                    type="email"
                    id="mentor-email"
                    name="email"
                    inputmode="email"
                    autocomplete="email"
                    autocorrect="off"
                    autocapitalize="none"
                    spellcheck="false"
                    enterkeyhint="next"
                    required
                    aria-describedby="mentor-email-hint"
                    data-error="mentor-email-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-email-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Enter a valid email address in the format name@example.com.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-phone" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Phone or WhatsApp Number <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <span id="mentor-phone-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Include country/area code for interview coordination.</span>
                  <input
                    type="tel"
                    id="mentor-phone"
                    name="phone"
                    inputmode="tel"
                    autocomplete="tel"
                    enterkeyhint="next"
                    minlength="7"
                    maxlength="30"
                    required
                    aria-describedby="mentor-phone-hint"
                    data-error="mentor-phone-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-phone-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please enter a reachable phone or WhatsApp number.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-country" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Country of Residence <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-country"
                    name="country"
                    autocomplete="country-name"
                    required
                    data-error="mentor-country-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select country...</option>
                    <option value="Canada">Canada</option>
                    <option value="United States">United States</option>
                  </select>
                  <p id="mentor-country-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select the country where you currently live.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-location" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    City &amp; State / Province <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <span id="mentor-location-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Example: Calgary, AB or Boston, MA</span>
                  <input
                    type="text"
                    id="mentor-location"
                    name="city_region"
                    autocomplete="address-level2"
                    enterkeyhint="next"
                    maxlength="100"
                    required
                    aria-describedby="mentor-location-hint"
                    data-error="mentor-location-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-location-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please enter your city and state or province.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-timezone" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Primary Time Zone <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-timezone"
                    name="timezone"
                    required
                    data-error="mentor-timezone-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select time zone...</option>
                    <option value="Pacific Time (PT)">Pacific (PT)</option>
                    <option value="Mountain Time (MT)">Mountain (MT)</option>
                    <option value="Central Time (CT)">Central (CT)</option>
                    <option value="Eastern Time (ET)">Eastern (ET)</option>
                    <option value="Atlantic Time (AT)">Atlantic (AT)</option>
                    <option value="Newfoundland Time (NT)">Newfoundland (NT)</option>
                    <option value="Alaska Time (AKT)">Alaska (AKT)</option>
                    <option value="Hawaii Time (HT)">Hawaii (HT)</option>
                  </select>
                  <p id="mentor-timezone-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select your primary time zone.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-work-auth" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Work / Contractor Eligibility <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-work-auth"
                    name="work_authorization"
                    required
                    data-error="mentor-work-auth-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select eligibility...</option>
                    <option value="Authorized in Canada">Authorized to contract / work in Canada</option>
                    <option value="Authorized in the United States">Authorized to contract / work in the United States</option>
                    <option value="Authorized in Both Canada & U.S.">Authorized in both Canada &amp; the United States</option>
                  </select>
                  <p id="mentor-work-auth-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select your contractor or work eligibility.</span>
                  </p>
                </div>
              </div>
            </div>

            <!-- PART 2: Subject Specialty & Formats -->
            <div class="space-y-5">
              <div class="flex items-center gap-3 pb-2.5 border-b border-slate-200/70 dark:border-white/10">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">2</span>
                <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Your Subject Specialty</h3>
              </div>

              <fieldset id="mentor-specialty-group" class="mentor-fieldset-group space-y-2.5">
                <legend class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  What is your primary subject area? <span aria-hidden="true" class="text-danger">*</span>
                </legend>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  ${MENTOR_SPECIALTY_OPTIONS.map(opt => `
                  <div class="mentor-choice-wrap">
                    <input
                      type="radio"
                      id="${escapeHtml(opt.id)}"
                      name="specialty_tracks"
                      value="${escapeHtml(opt.value)}"
                      class="mentor-choice-input"
                    />
                    <label for="${escapeHtml(opt.id)}" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-start gap-3 h-full">
                      <span class="mentor-choice-indicator mentor-choice-indicator--radio mt-0.5" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="min-w-0">
                        <span class="block text-sm font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(opt.label)}</span>
                        <span class="block text-[13px] text-slate-500 dark:text-zinc-400 mt-0.5 leading-snug">${escapeHtml(opt.detail)}</span>
                      </span>
                    </label>
                  </div>`).join("")}
                </div>
                <p id="mentor-specialty-error" class="group-error-msg items-start gap-1.5 text-xs font-semibold text-danger pt-1">
                  <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                  <span>Please choose your primary subject area.</span>
                </p>
              </fieldset>

              <div class="mentor-field flex flex-col gap-1.5">
                <label for="mentor-exact-subjects" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Your Specialty Course &amp; Scores / Distinctions <span aria-hidden="true" class="text-danger">*</span>
                </label>
                <span id="mentor-exact-subjects-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">
                  Name the specific course or exam you specialize in, plus your own exam scores or distinctions if applicable.
                </span>
                <input
                  type="text"
                  id="mentor-exact-subjects"
                  name="exact_courses"
                  enterkeyhint="next"
                  maxlength="240"
                  required
                  aria-describedby="mentor-exact-subjects-hint"
                  data-error="mentor-exact-subjects-error"
                  class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                <p id="mentor-exact-subjects-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                  <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                  <span>Please list the specific courses or exams you are applying to teach.</span>
                </p>
              </div>

              <fieldset class="space-y-2.5">
                <legend class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Which formats are you interested in? (Select all that apply)
                </legend>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="fmt-1on1" name="teaching_formats" value="1-on-1 Mentorship" class="mentor-choice-input" checked />
                    <label for="fmt-1on1" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">1-on-1 Mentorship</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="fmt-cohorts" name="teaching_formats" value="Live Group Cohorts" class="mentor-choice-input" />
                    <label for="fmt-cohorts" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Live Group Cohorts</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="fmt-curriculum" name="teaching_formats" value="On-Demand Course Content" class="mentor-choice-input" />
                    <label for="fmt-curriculum" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">On-Demand Course Content</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="fmt-webinars" name="teaching_formats" value="Live Webinars (Students & Parents)" class="mentor-choice-input" />
                    <label for="fmt-webinars" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Live Webinars (Students &amp; Parents)</span>
                    </label>
                  </div>
                </div>
              </fieldset>
            </div>

            <!-- PART 3: Teaching Certification, Credentials & Experience -->
            <div class="space-y-5">
              <div class="flex items-center gap-3 pb-2.5 border-b border-slate-200/70 dark:border-white/10">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">3</span>
                <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Teaching Certification &amp; Academic Background</h3>
              </div>

              <fieldset class="space-y-2.5">
                <legend class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Are you a certified teacher? <span aria-hidden="true" class="text-danger">*</span>
                </legend>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
                  <div class="mentor-choice-wrap">
                    <input type="radio" id="cert-yes" name="certification_status" value="Certified Teacher (State / Provincial License)" class="mentor-choice-input" checked required />
                    <label for="cert-yes" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-start gap-3 h-full">
                      <span class="mentor-choice-indicator mentor-choice-indicator--radio mt-0.5" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span>
                        <span class="block text-sm font-bold text-slate-900 dark:text-white">Yes, Certified Classroom Teacher</span>
                        <span class="block text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Active state, provincial, or national teaching license</span>
                      </span>
                    </label>
                  </div>

                  <div class="mentor-choice-wrap">
                    <input type="radio" id="cert-examiner" name="certification_status" value="AP Reader / IB Examiner / University Instructor" class="mentor-choice-input" required />
                    <label for="cert-examiner" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-start gap-3 h-full">
                      <span class="mentor-choice-indicator mentor-choice-indicator--radio mt-0.5" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span>
                        <span class="block text-sm font-bold text-slate-900 dark:text-white">AP Reader, IB Examiner, or University Faculty</span>
                        <span class="block text-xs text-slate-500 dark:text-zinc-400 mt-0.5">College Board / IB scorer, professor, lecturer, or graduate TA</span>
                      </span>
                    </label>
                  </div>

                  <div class="mentor-choice-wrap">
                    <input type="radio" id="cert-specialist" name="certification_status" value="Subject Specialist (PhD, MSc, MD/DMD, or Medalist, Uncertified)" class="mentor-choice-input" required />
                    <label for="cert-specialist" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-start gap-3 h-full">
                      <span class="mentor-choice-indicator mentor-choice-indicator--radio mt-0.5" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span>
                        <span class="block text-sm font-bold text-slate-900 dark:text-white">Subject Specialist (Not Classroom Certified)</span>
                        <span class="block text-xs text-slate-500 dark:text-zinc-400 mt-0.5">PhD/MSc researcher, MD/DMD graduate, or Olympiad medalist</span>
                      </span>
                    </label>
                  </div>

                  <div class="mentor-choice-wrap">
                    <input type="radio" id="cert-inprogress" name="certification_status" value="Certification In Progress (B.Ed. / M.Ed.)" class="mentor-choice-input" required />
                    <label for="cert-inprogress" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-start gap-3 h-full">
                      <span class="mentor-choice-indicator mentor-choice-indicator--radio mt-0.5" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span>
                        <span class="block text-sm font-bold text-slate-900 dark:text-white">Certification In Progress</span>
                        <span class="block text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Currently completing B.Ed., M.Ed., or teaching credential</span>
                      </span>
                    </label>
                  </div>
                </div>
              </fieldset>

              <div class="mentor-field flex flex-col gap-1.5">
                <label for="mentor-cert-details" id="mentor-cert-details-label" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Teaching Certificate, APSI, or Academic Credential Details
                </label>
                <span id="mentor-cert-details-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">
                  If certified, list your issuing state/province and subject endorsement (e.g., Alberta Permanent Professional Certificate, Ontario OCT, California Single Subject Physics, or College Board APSI). Otherwise, note any university TA or competition credentials.
                </span>
                <input
                  type="text"
                  id="mentor-cert-details"
                  name="certification_details"
                  enterkeyhint="next"
                  maxlength="200"
                  aria-describedby="mentor-cert-details-hint"
                  class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-degree" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Highest Academic Degree <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-degree"
                    name="highest_degree"
                    required
                    data-error="mentor-degree-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select degree level...</option>
                    <option value="PhD / EdD / Doctorate">PhD / EdD / Doctorate (Completed or Candidate)</option>
                    <option value="MD / DMD / DDS">MD / DMD / DDS (Completed or Medical/Dental Student)</option>
                    <option value="Master’s Degree (MSc, MA, MEd, MEng)">Master’s Degree (MSc, MA, MEd, MEng)</option>
                    <option value="Bachelor’s Degree (BSc, BA, BEd, BEng)">Bachelor’s Degree (BSc, BA, BEd, BEng)</option>
                    <option value="Current Undergraduate (Honors / Olympiad Medalist)">Current Undergraduate (Top-Percentile / Medalist)</option>
                  </select>
                  <p id="mentor-degree-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select your highest academic degree.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-university" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    University / Institution &amp; Major <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="mentor-university"
                    name="university_and_major"
                    autocomplete="organization"
                    enterkeyhint="next"
                    maxlength="160"
                    required
                    data-error="mentor-university-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-university-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please enter your university and field of study.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-experience-years" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Years of Teaching / Tutoring Experience <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-experience-years"
                    name="years_experience"
                    required
                    data-error="mentor-experience-years-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select experience...</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1–2 years">1–2 years</option>
                    <option value="3–5 years">3–5 years</option>
                    <option value="6–10 years">6–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                  <p id="mentor-experience-years-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select your years of teaching or tutoring experience.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-profile-url" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    LinkedIn, CV, or Faculty Page URL <span class="font-medium text-slate-500 dark:text-zinc-400">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    id="mentor-profile-url"
                    name="profile_url"
                    inputmode="url"
                    autocorrect="off"
                    autocapitalize="none"
                    spellcheck="false"
                    enterkeyhint="next"
                    maxlength="300"
                    data-error="mentor-profile-url-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-profile-url-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please include https:// at the start of your profile or CV link.</span>
                  </p>
                </div>
              </div>

              <div class="mentor-field flex flex-col gap-1.5">
                <label for="mentor-track-record" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Teaching Experience &amp; Background <span aria-hidden="true" class="text-danger">*</span>
                </label>
                <span id="mentor-track-record-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">
                  Tell us briefly where you’ve taught or tutored, the kinds of students you’ve worked with, and any student results or awards you’d like to share.
                </span>
                <textarea
                  id="mentor-track-record"
                  name="teaching_track_record"
                  rows="4"
                  minlength="25"
                  maxlength="2000"
                  required
                  aria-describedby="mentor-track-record-hint"
                  data-error="mentor-track-record-error"
                  class="mentor-app-control resize-y w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                ></textarea>
                <p id="mentor-track-record-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                  <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                  <span>Please write at least a couple of sentences (25+ characters) about your teaching experience.</span>
                </p>
              </div>
            </div>

            <!-- PART 4: YouTube Teaching Demo Video -->
            <div class="space-y-5 rounded-3xl border border-indigo-500/30 bg-indigo-500/[0.04] dark:bg-indigo-500/[0.08] p-5 sm:p-7">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-indigo-500/20">
                <div class="flex items-center gap-3">
                  <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">4</span>
                  <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">YouTube Teaching Demo Video</h3>
                </div>
                <a href="#youtube-demo-guide" class="text-xs font-bold text-brand hover:underline">
                  Review recording checklist &uarr;
                </a>
              </div>

              <div class="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed space-y-1">
                <p>
                  <strong>Quick checklist:</strong> 5–8 minutes &bull; Teach 1 challenging concept or problem step by step on a digital whiteboard/tablet &bull; Set YouTube visibility to <strong>Unlisted</strong> or <strong>Public</strong> (never <strong>Private</strong>).
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="mentor-field flex flex-col gap-1.5 sm:col-span-2">
                  <label for="mentor-youtube-url" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    YouTube Teaching Demo URL <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <span id="mentor-youtube-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">
                    Accepted formats: https://www.youtube.com/watch?v=... or https://youtu.be/... (Unlisted or Public)
                  </span>
                  <input
                    type="url"
                    id="mentor-youtube-url"
                    name="youtube_demo_url"
                    inputmode="url"
                    autocorrect="off"
                    autocapitalize="none"
                    spellcheck="false"
                    enterkeyhint="next"
                    maxlength="300"
                    required
                    aria-describedby="mentor-youtube-hint"
                    data-error="mentor-youtube-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-youtube-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...) set to Unlisted or Public.</span>
                  </p>
                </div>

                <!-- Instant Live YouTube Link Verification & Playback Check -->
                <div id="mentor-youtube-preview" hidden class="hidden sm:col-span-2 rounded-2xl border border-emerald-500/35 bg-white dark:bg-navy-950 p-4 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <img
                        id="mentor-youtube-thumb"
                        src=""
                        alt="Preview thumbnail of your YouTube teaching demo"
                        width="120"
                        height="68"
                        loading="lazy"
                        class="w-24 h-14 rounded-lg object-cover bg-slate-200 dark:bg-navy-800 shrink-0 border border-slate-200 dark:border-white/10"
                      />
                      <div class="min-w-0">
                        <p class="text-xs font-extrabold uppercase tracking-wider text-success font-display">
                          Valid YouTube Link Detected
                        </p>
                        <p id="mentor-youtube-id-note" class="text-xs text-slate-600 dark:text-zinc-400 mt-0.5 truncate"></p>
                      </div>
                    </div>
                    <button
                      type="button"
                      id="mentor-youtube-test-btn"
                      aria-expanded="false"
                      aria-controls="mentor-youtube-embed-stage"
                      class="shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full border border-indigo-500/35 bg-indigo-500/10 hover:bg-indigo-500/15 text-xs font-bold text-indigo-700 dark:text-indigo-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      Test Video Playback
                    </button>
                  </div>
                  <div id="mentor-youtube-embed-stage" hidden class="hidden aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10"></div>
                </div>

                <div class="mentor-field flex flex-col gap-1.5 sm:col-span-2">
                  <label for="mentor-video-topic" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Course &amp; Topic Shown in Your Video <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <span id="mentor-video-topic-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">
                    Example: AP Chemistry (Buffer Titration FRQ) or AP Calculus BC (Lagrange Error Bound)
                  </span>
                  <input
                    type="text"
                    id="mentor-video-topic"
                    name="video_topic"
                    enterkeyhint="next"
                    maxlength="180"
                    required
                    aria-describedby="mentor-video-topic-hint"
                    data-error="mentor-video-topic-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="mentor-video-topic-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please share the course and topic covered in your YouTube teaching video.</span>
                  </p>
                </div>
              </div>
            </div>

            <!-- PART 5: Weekly Availability, Online Setup & Background Check -->
            <div class="space-y-5">
              <div class="flex items-center gap-3 pb-2.5 border-b border-slate-200/70 dark:border-white/10">
                <span class="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">5</span>
                <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Availability &amp; Online Teaching Setup</h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-weekly-hours" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Hours Per Week You’d Like to Teach <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-weekly-hours"
                    name="weekly_hours"
                    required
                    data-error="mentor-weekly-hours-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select weekly hours...</option>
                    <option value="3–5 hours / week">3–5 hours / week</option>
                    <option value="6–10 hours / week">6–10 hours / week</option>
                    <option value="11–20 hours / week">11–20 hours / week</option>
                    <option value="20+ hours / week">20+ hours / week</option>
                  </select>
                  <p id="mentor-weekly-hours-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select how many hours per week you hope to teach.</span>
                  </p>
                </div>

                <div class="mentor-field flex flex-col gap-1.5">
                  <label for="mentor-stylus-setup" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Digital Whiteboard / Stylus Setup <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="mentor-stylus-setup"
                    name="stylus_setup"
                    required
                    data-error="mentor-stylus-setup-error"
                    class="mentor-app-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-navy-950 px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <option value="">Select setup...</option>
                    <option value="Yes, iPad / Apple Pencil, Wacom, or Surface stylus ready">Yes, I have an iPad, Wacom, or stylus tablet ready</option>
                    <option value="Willing to set up a pen tablet prior to onboarding">Not yet, but I can set up a pen tablet before starting</option>
                    <option value="Humanities / Writing specialist (live document annotation)">Humanities / Writing specialist (live document annotation)</option>
                  </select>
                  <p id="mentor-stylus-setup-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                    <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                    <span>Please select your online whiteboard or stylus setup.</span>
                  </p>
                </div>
              </div>

              <fieldset class="space-y-2.5">
                <legend class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Preferred Teaching Windows (Your Local Time)
                </legend>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="win-weekdays" name="schedule_windows" value="Weekday Afternoons / Evenings" class="mentor-choice-input" checked />
                    <label for="win-weekdays" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Weekday Afternoons &amp; Evenings</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="win-saturdays" name="schedule_windows" value="Saturdays" class="mentor-choice-input" />
                    <label for="win-saturdays" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Saturdays</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="win-sundays" name="schedule_windows" value="Sundays" class="mentor-choice-input" />
                    <label for="win-sundays" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Sundays</span>
                    </label>
                  </div>
                  <div class="mentor-choice-wrap">
                    <input type="checkbox" id="win-intensives" name="schedule_windows" value="Spring AP / Exam Review Intensives" class="mentor-choice-input" />
                    <label for="win-intensives" class="mentor-choice-label rounded-2xl px-4 py-3 flex items-center gap-2.5">
                      <span class="mentor-choice-indicator mentor-choice-indicator--check" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-sm font-bold text-slate-900 dark:text-white">Spring Exam-Season Intensives</span>
                    </label>
                  </div>
                </div>
              </fieldset>

              <div class="mentor-field flex flex-col gap-1.5">
                <div class="mentor-choice-wrap">
                  <input
                    type="checkbox"
                    id="mentor-bg-consent"
                    name="background_check_consent"
                    value="Confirmed"
                    required
                    data-error="mentor-bg-consent-error"
                    class="mentor-choice-input"
                  />
                  <label for="mentor-bg-consent" class="mentor-choice-label rounded-2xl px-4 py-3.5 flex items-start gap-3">
                    <span class="mentor-choice-indicator mentor-choice-indicator--check mt-0.5" aria-hidden="true">
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </span>
                    <span class="text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
                      <strong>Background Check &amp; Accuracy <span aria-hidden="true" class="text-danger">*</span>:</strong> I confirm that the information and teaching video above are my own, and I’m willing to complete a standard background check before working with students.
                    </span>
                  </label>
                </div>
                <p id="mentor-bg-consent-error" class="error-msg items-start gap-1.5 text-xs font-semibold text-danger mt-0.5">
                  <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 mt-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg><span class="sr-only">Error:</span>
                  <span>Please confirm accuracy and background-check readiness to submit your application.</span>
                </p>
              </div>
            </div>

            <p id="mentor-submit-error" hidden class="hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300"></p>

            <div class="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3.5">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p class="text-[13px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                  Questions about the role? Email our academic team at <a href="mailto:${escapeHtml(CONTACT_DETAILS.email)}" class="font-bold text-slate-800 dark:text-zinc-200 hover:text-brand underline underline-offset-2">${escapeHtml(CONTACT_DETAILS.email)}</a>
                </p>
                <button
                  type="submit"
                  id="mentor-submit-button"
                  class="w-full sm:w-auto shrink-0 whitespace-nowrap min-h-[50px] px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-black font-display text-sm sm:text-base shadow-lg transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  <span id="mentor-submit-label">Submit Mentor Application</span>
                  <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
              <p class="flex items-start sm:items-center gap-2 text-[13px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                <svg aria-hidden="true" class="lucide w-4 h-4 text-success shrink-0 mt-0.5 sm:mt-0" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                <span>Your Unlisted YouTube video is only watched by our hiring team and is never shared anywhere else.</span>
              </p>
            </div>
          </form>

          <!-- Application Confirmation Packet Panel -->
          <div id="mentor-confirmation-panel" hidden class="hidden rounded-3xl border border-emerald-500/35 bg-emerald-500/[0.07] dark:bg-emerald-500/[0.11] p-6 sm:p-8">
            <div class="flex items-start gap-3.5">
              <span class="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 inline-flex items-center justify-center shrink-0">
                <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
              </span>
              <div>
                <span id="mentor-confirmation-badge" class="text-xs font-extrabold uppercase tracking-widest text-emerald-700 dark:text-emerald-300 font-display">Application Ready to Send</span>
                <h3 id="mentor-confirmation-heading" tabindex="-1" class="mt-0.5 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">
                  Thank you for applying to teach at Master Your Courses
                </h3>
                <p id="mentor-confirmation-copy" class="mt-2 text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
                  Pick whichever email option below is easiest to send your completed application and YouTube link to <strong>${escapeHtml(CONTACT_DETAILS.email)}</strong>. You can attach your resume or CV to the email before sending.
                </p>
              </div>
            </div>

            <dl id="mentor-confirmation-summary" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm"></dl>

            <div id="mentor-direct-delivery-actions" class="mt-6 pt-5 border-t border-emerald-500/25 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
              <a
                id="mentor-mailto-launch"
                href="mailto:${escapeHtml(CONTACT_DETAILS.email)}"
                class="min-h-[46px] px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black font-display inline-flex items-center justify-center gap-2 shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>Open in Mail App</span>
              </a>
              <a
                id="mentor-gmail-launch"
                href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(CONTACT_DETAILS.email)}"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[46px] px-5 py-2.5 rounded-full border border-indigo-500/35 bg-white/90 dark:bg-navy-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Compose in Gmail</span>
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </a>
              <button
                type="button"
                id="mentor-copy-packet"
                class="min-h-[46px] px-4 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/85 dark:bg-navy-900 hover:bg-white dark:hover:bg-navy-800 text-xs sm:text-sm font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span data-copy-packet-text>Copy Application Packet</span>
              </button>
            </div>

            <div class="mt-4 flex items-center">
              <button
                type="button"
                id="mentor-edit-button"
                class="text-xs sm:text-sm font-bold text-slate-600 dark:text-zinc-300 hover:text-brand underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                &larr; Edit application details
              </button>
            </div>
          </div>

          <p id="mentor-live-announcer" role="status" aria-live="polite" class="visually-hidden"></p>
        </div>
      </div>
    </section>

    <!-- Mentor Applicant FAQs -->
    <section id="mentor-faq" aria-labelledby="mentor-faq-heading" class="section-space-major max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
      <div class="lg:col-span-4">
        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-3">
          Applicant FAQ
        </span>
        <h2 id="mentor-faq-heading" class="mt-1 text-[1.75rem] sm:text-[2.1rem] font-black font-display tracking-tight leading-tight text-slate-950 dark:text-white">
          Common Questions From Prospective Mentors
        </h2>
      </div>

      <div class="lg:col-span-8 border-t border-slate-300/70 dark:border-white/10">
        ${MENTOR_FAQS.map((faq, index) => `
        <details${index === 0 ? " open" : ""} class="mentor-faq-item group border-b border-slate-300/70 dark:border-white/10 py-5 sm:py-6">
          <summary class="cursor-pointer font-bold font-display text-base sm:text-lg text-slate-950 dark:text-white hover:text-brand group-open:text-brand transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg">
            <span>${escapeHtml(faq.question)}</span>
            <svg aria-hidden="true" class="lucide mentor-faq-chevron w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <p class="mt-3 pr-10 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            ${escapeHtml(faq.answer)}
          </p>
        </details>`).join("")}
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {
      const form = document.getElementById("mentor-application-form");
      if (!form) return;

      const youtubeInput = document.getElementById("mentor-youtube-url");
      const youtubePreview = document.getElementById("mentor-youtube-preview");
      const youtubeThumb = document.getElementById("mentor-youtube-thumb");
      const youtubeIdNote = document.getElementById("mentor-youtube-id-note");
      const youtubeTestBtn = document.getElementById("mentor-youtube-test-btn");
      const youtubeEmbedStage = document.getElementById("mentor-youtube-embed-stage");
      const specialtyGroup = document.getElementById("mentor-specialty-group");
      const timezoneSelect = document.getElementById("mentor-timezone");
      const certDetailsInput = document.getElementById("mentor-cert-details");
      const certDetailsLabel = document.getElementById("mentor-cert-details-label");

      const confirmPanel = document.getElementById("mentor-confirmation-panel");
      const confirmBadge = document.getElementById("mentor-confirmation-badge");
      const confirmHeading = document.getElementById("mentor-confirmation-heading");
      const confirmCopy = document.getElementById("mentor-confirmation-copy");
      const confirmSummary = document.getElementById("mentor-confirmation-summary");
      const directDeliveryActions = document.getElementById("mentor-direct-delivery-actions");
      const mailtoLaunch = document.getElementById("mentor-mailto-launch");
      const gmailLaunch = document.getElementById("mentor-gmail-launch");
      const copyPacketBtn = document.getElementById("mentor-copy-packet");
      const editButton = document.getElementById("mentor-edit-button");
      const submitButton = document.getElementById("mentor-submit-button");
      const submitLabel = document.getElementById("mentor-submit-label");
      const submitError = document.getElementById("mentor-submit-error");
      const announcer = document.getElementById("mentor-live-announcer");
      const defaultTitle = document.title;
      let latestApplicationPacket = "";
      let activeYoutubeId = "";
      let lastAutoStarterCourses = "";

      const rolesFilterForm = document.getElementById("open-roles-filter-form");
      const roleCards = [...document.querySelectorAll("[data-role-card]")];
      const appliedRoleInput = document.getElementById("mentor-applied-role");
      const selectedRoleBanner = document.getElementById("selected-role-banner");
      const selectedRoleTitleNode = document.getElementById("selected-role-title");
      const clearSelectedRoleBtn = document.getElementById("clear-selected-role");
      const exactSubjectsInput = document.getElementById("mentor-exact-subjects");
      const appSection = document.getElementById("mentor-application-section");

      // Department filter for Current Open Mentor Roles
      rolesFilterForm?.addEventListener("change", () => {
        const selectedDept = rolesFilterForm.querySelector('input[name="role_department"]:checked')?.value || "all";
        let visibleCount = 0;
        roleCards.forEach(card => {
          const matches = selectedDept === "all" || card.getAttribute("data-role-department") === selectedDept;
          card.hidden = !matches;
          card.classList.toggle("hidden", !matches);
          if (matches) visibleCount += 1;
        });
        // Phone swipe row: start from the first matching role after a filter change
        const rolesGrid = document.getElementById("open-roles-grid");
        if (rolesGrid) rolesGrid.scrollLeft = 0;
        if (announcer) {
          announcer.textContent =
            "Showing " + visibleCount + (visibleCount === 1 ? " open mentor role." : " open mentor roles.");
        }
      });

      const selectMentorRole = (btn, shouldScroll = true) => {
        const roleTitle = btn.getAttribute("data-role-title") || "";
        const specId = btn.getAttribute("data-specialty-id") || "";
        const starterCourses = btn.getAttribute("data-starter-courses") || "";
        if (!roleTitle) return;

        if (appliedRoleInput) appliedRoleInput.value = roleTitle;
        if (selectedRoleTitleNode) selectedRoleTitleNode.textContent = roleTitle;
        if (selectedRoleBanner) {
          selectedRoleBanner.hidden = false;
          selectedRoleBanner.classList.remove("hidden");
        }

        if (specId) {
          const specCheckbox = document.getElementById(specId);
          if (specCheckbox) {
            specCheckbox.checked = true;
            specialtyGroup?.removeAttribute("data-group-invalid");
          }
        }

        if (
          exactSubjectsInput &&
          starterCourses &&
          (!exactSubjectsInput.value.trim() || exactSubjectsInput.value.trim() === lastAutoStarterCourses)
        ) {
          exactSubjectsInput.value = starterCourses;
          lastAutoStarterCourses = starterCourses;
        }

        if (shouldScroll) {
          appSection?.scrollIntoView({ behavior: "smooth", block: "start" });
          document.getElementById("mentor-name")?.focus({ preventScroll: true });
        }
      };

      document.querySelectorAll("[data-apply-role]").forEach(btn => {
        btn.addEventListener("click", () => selectMentorRole(btn, true));
      });

      clearSelectedRoleBtn?.addEventListener("click", () => {
        if (appliedRoleInput) appliedRoleInput.value = "";
        if (selectedRoleTitleNode) selectedRoleTitleNode.textContent = "";
        if (selectedRoleBanner) {
          selectedRoleBanner.hidden = true;
          selectedRoleBanner.classList.add("hidden");
        }
      });

      // Support ?role=role-fma-usapho deep links
      const roleQuery = new URLSearchParams(window.location.search).get("role");
      if (roleQuery) {
        const matchingBtn = document.querySelector('[data-apply-role="' + CSS.escape(roleQuery) + '"]');
        if (matchingBtn) selectMentorRole(matchingBtn, false);
      }

      // Auto-select applicant's U.S. / Canadian time zone when unambiguous
      if (timezoneSelect && !timezoneSelect.value && typeof Intl !== "undefined") {
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
          if (/Vancouver|Los_Angeles|Tijuana/i.test(tz)) timezoneSelect.value = "Pacific Time (PT)";
          else if (/Edmonton|Calgary|Denver|Phoenix|Boise/i.test(tz)) timezoneSelect.value = "Mountain Time (MT)";
          else if (/Winnipeg|Regina|Chicago|Dallas/i.test(tz)) timezoneSelect.value = "Central Time (CT)";
          else if (/Toronto|Montreal|New_York|Detroit/i.test(tz)) timezoneSelect.value = "Eastern Time (ET)";
          else if (/Halifax|Moncton/i.test(tz)) timezoneSelect.value = "Atlantic Time (AT)";
          else if (/St_Johns/i.test(tz)) timezoneSelect.value = "Newfoundland Time (NT)";
          else if (/Anchorage|Juneau|Nome|Sitka|Yakutat/i.test(tz)) timezoneSelect.value = "Alaska Time (AKT)";
          else if (/Honolulu/i.test(tz)) timezoneSelect.value = "Hawaii Time (HT)";
        } catch (_) {}
      }

      // Extract 11-character YouTube Video ID from watch, youtu.be, shorts, live, or embed URLs
      const extractYouTubeId = rawValue => {
        const val = String(rawValue || "").trim();
        if (!val) return "";
        let parsed;
        try {
          parsed = new URL(val);
        } catch (_) {
          return "";
        }
        const host = parsed.hostname.replace(/^www\\./i, "").replace(/^m\\./i, "").toLowerCase();
        let candidate = "";
        if (host === "youtu.be") {
          candidate = parsed.pathname.split("/").filter(Boolean)[0] || "";
        } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
          if (parsed.pathname === "/watch") {
            candidate = parsed.searchParams.get("v") || "";
          } else {
            const segs = parsed.pathname.split("/").filter(Boolean);
            if (["shorts", "embed", "live", "v"].includes(segs[0])) {
              candidate = segs[1] || "";
            }
          }
        }
        return /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : "";
      };

      const syncYouTubeField = () => {
        if (!youtubeInput) return;
        const val = youtubeInput.value.trim();
        if (!val) {
          youtubeInput.setCustomValidity("");
          activeYoutubeId = "";
        } else {
          const ytId = extractYouTubeId(val);
          activeYoutubeId = ytId;
          youtubeInput.setCustomValidity(
            ytId ? "" : "Please enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...) set to Unlisted or Public."
          );
        }

        if (youtubePreview && youtubeThumb && youtubeIdNote) {
          if (activeYoutubeId) {
            youtubeThumb.src = "https://i.ytimg.com/vi/" + activeYoutubeId + "/hqdefault.jpg";
            youtubeIdNote.textContent =
              "Video ID: " + activeYoutubeId + " \\u2022 Confirm visibility is set to Unlisted or Public";
            youtubePreview.hidden = false;
            youtubePreview.classList.remove("hidden");
          } else {
            youtubePreview.hidden = true;
            youtubePreview.classList.add("hidden");
            if (youtubeEmbedStage) {
              youtubeEmbedStage.replaceChildren();
              youtubeEmbedStage.hidden = true;
              youtubeEmbedStage.classList.add("hidden");
            }
            youtubeTestBtn?.setAttribute("aria-expanded", "false");
          }
        }
      };

      youtubeTestBtn?.addEventListener("click", () => {
        if (!youtubeEmbedStage || !activeYoutubeId) return;
        const willOpen = youtubeEmbedStage.hidden;
        if (willOpen) {
          const iframe = document.createElement("iframe");
          iframe.src = "https://www.youtube.com/embed/" + activeYoutubeId + "?rel=0";
          iframe.title = "YouTube teaching demo playback check";
          iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
          iframe.allowFullscreen = true;
          iframe.className = "w-full h-full border-0";
          youtubeEmbedStage.replaceChildren(iframe);
          youtubeEmbedStage.hidden = false;
          youtubeEmbedStage.classList.remove("hidden");
          youtubeTestBtn.textContent = "Hide Video Preview";
        } else {
          youtubeEmbedStage.replaceChildren();
          youtubeEmbedStage.hidden = true;
          youtubeEmbedStage.classList.add("hidden");
          youtubeTestBtn.textContent = "Test Video Playback";
        }
        youtubeTestBtn.setAttribute("aria-expanded", String(willOpen));
      });

      // Update certification detail label cue based on selected radio
      const updateCertRequirement = () => {
        if (!certDetailsInput || !certDetailsLabel) return;
        const selectedCert = form.querySelector('input[name="certification_status"]:checked')?.value || "";
        const isCertified = selectedCert.startsWith("Certified Teacher");
        certDetailsLabel.innerHTML = isCertified
          ? 'Issuing State / Province &amp; Teaching Certificate Endorsement <span aria-hidden="true" class="text-danger">*</span>'
          : 'Teaching Certificate, APSI, or Academic Credential Details <span class="font-medium text-slate-500 dark:text-zinc-400">(Optional)</span>';
        certDetailsInput.required = isCertified;
      };
      form.querySelectorAll('input[name="certification_status"]').forEach(radio => {
        radio.addEventListener("change", updateCertRequirement);
      });
      updateCertRequirement();

      // Primary subject-area radio group validation (visible options in active phase)
      const getVisibleSpecialtyBoxes = () =>
        [...form.querySelectorAll('input[name="specialty_tracks"]')].filter(
          box => box.closest(".mentor-choice-wrap")?.offsetParent !== null || box.checked
        );

      const validateSpecialtyGroup = (showError = false) => {
        const boxes = [...form.querySelectorAll('input[name="specialty_tracks"]')];
        const hasChecked = boxes.some(b => b.checked);
        if (specialtyGroup) {
          if (!hasChecked && showError) {
            specialtyGroup.setAttribute("data-group-invalid", "true");
          } else if (hasChecked) {
            specialtyGroup.removeAttribute("data-group-invalid");
          }
        }
        return hasChecked;
      };

      form.querySelectorAll('input[name="specialty_tracks"]').forEach(box => {
        box.addEventListener("change", () => validateSpecialtyGroup(false));
      });

      // Deferred validation (:user-invalid + .user-invalid-fallback)
      const supportsUserInvalid =
        typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("selector(:user-invalid)");
      const dirtyState = new WeakMap();
      const flagged = new WeakSet();
      const announced = new WeakSet();
      let announceTimer;
      let announcedField;

      const linkError = (el, shown) => {
        const errorId = el.dataset?.error;
        if (!errorId) return;
        const ids = (el.getAttribute("aria-describedby") || "")
          .split(/\\s+/)
          .filter(id => id && id !== errorId);
        if (shown) ids.push(errorId);
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
        else el.removeAttribute("aria-describedby");
      };

      const spokenText = node => {
        const copy = node.cloneNode(true);
        copy.querySelectorAll('[aria-hidden="true"]').forEach(n => n.remove());
        copy.querySelectorAll('[role="img"][aria-label]').forEach(n => {
          n.replaceWith(n.getAttribute("aria-label") + ": ");
        });
        return (copy.textContent || "").replace(/\\s+/g, " ").trim();
      };

      const announceError = el => {
        if (!announcer || !el.dataset?.error) return;
        const error = document.getElementById(el.dataset.error);
        if (!error) return;
        const label = el.labels?.[0] ? spokenText(el.labels[0]) + ": " : "";
        clearTimeout(announceTimer);
        announcer.textContent = "";
        announcedField = el;
        announceTimer = setTimeout(() => {
          announcer.textContent = label + spokenText(error);
        }, 500);
      };

      const isFieldInvalidAfterInteraction = el => {
        const state = dirtyState.get(el);
        if (state?.submitted) {
          const isValid = el.validity.valid;
          el.classList.toggle("user-invalid-fallback", !isValid);
          el.classList.toggle("user-valid-fallback", isValid);
          return !isValid;
        }
        if (supportsUserInvalid) {
          const invalid = el.matches(":user-invalid");
          if (!invalid) el.classList.remove("user-invalid-fallback");
          return invalid;
        }
        if (!state || !state.hasBlurred) return false;
        const isValid = el.validity.valid;
        el.classList.toggle("user-invalid-fallback", !isValid);
        el.classList.toggle("user-valid-fallback", isValid);
        return !isValid;
      };

      const syncAria = (el, announce = false) => {
        if (!el || !el.matches?.("input, select, textarea")) return;
        if (el.name === "company_website" || el.name === "specialty_tracks") return;
        const invalid = isFieldInvalidAfterInteraction(el);
        if (invalid) {
          if (announce && !announced.has(el)) {
            announceError(el);
            announced.add(el);
          }
          el.setAttribute("aria-invalid", "true");
          linkError(el, true);
          flagged.add(el);
        } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
          el.setAttribute("aria-invalid", "false");
          linkError(el, false);
          el.classList.remove("user-invalid-fallback");
          flagged.delete(el);
          announced.delete(el);
          if (announcedField === el && announcer) {
            clearTimeout(announceTimer);
            announcer.textContent = "";
          }
        }
      };

      const formControls = [...form.querySelectorAll("input, select, textarea")].filter(
        el => el.name !== "company_website" && el.name !== "specialty_tracks"
      );
      formControls.forEach(el => syncAria(el));

      youtubeInput?.addEventListener("input", () => {
        syncYouTubeField();
        syncAria(youtubeInput, false);
      });
      youtubeInput?.addEventListener("blur", () => {
        syncYouTubeField();
      });

      form.addEventListener("blur", event => {
        const el = event.target;
        if (!el.matches?.("input, select, textarea")) return;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false, submitted: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (supportsUserInvalid || state.hasInteracted || state.submitted) {
          syncAria(el, true);
        }
      }, true);

      form.addEventListener("input", event => {
        const el = event.target;
        if (!el.matches?.("input, select, textarea")) return;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false, submitted: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (el.hasAttribute("aria-invalid")) syncAria(el, false);
      });

      form.addEventListener("change", event => {
        const el = event.target;
        if (!el.matches?.("input, select, textarea")) return;
        const state = dirtyState.get(el) || { hasInteracted: true, hasBlurred: true, submitted: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        syncAria(el, true);
      }, true);

      form.addEventListener("invalid", event => {
        const el = event.target;
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true, submitted: true });
        announced.add(el);
        syncAria(el, false);
      }, true);

      copyPacketBtn?.addEventListener("click", async () => {
        if (!latestApplicationPacket || !navigator.clipboard?.writeText) return;
        const labelNode = copyPacketBtn.querySelector("[data-copy-packet-text]");
        const prev = labelNode ? labelNode.textContent : "Copy Application Packet";
        try {
          await navigator.clipboard.writeText(latestApplicationPacket);
          if (labelNode) labelNode.textContent = "Copied";
          if (announcer) announcer.textContent = "Copied mentor application packet to clipboard.";
          setTimeout(() => {
            if (labelNode) labelNode.textContent = prev;
          }, 2000);
        } catch (_) {}
      });

      form.addEventListener("submit", async event => {
        event.preventDefault();
        if (submitError) {
          submitError.hidden = true;
          submitError.classList.add("hidden");
          submitError.textContent = "";
        }

        const honeypot = form.elements.namedItem("company_website");
        if (honeypot && honeypot.value) return;

        syncYouTubeField();
        const specialtyValid = validateSpecialtyGroup(true);
        const nativeValid = form.checkValidity();

        if (!specialtyValid || !nativeValid) {
          formControls.forEach(ctrl => {
            if (!ctrl.validity.valid) {
              dirtyState.set(ctrl, { hasInteracted: true, hasBlurred: true, submitted: true });
              announced.add(ctrl);
              syncAria(ctrl, false);
            }
          });
          const firstInvalidField = formControls.find(ctrl => !ctrl.validity.valid);
          const firstVisibleSpec = getVisibleSpecialtyBoxes()[0];
          if (!specialtyValid && firstVisibleSpec && (!firstInvalidField || (firstVisibleSpec.compareDocumentPosition(firstInvalidField) & Node.DOCUMENT_POSITION_FOLLOWING))) {
            firstVisibleSpec.focus();
            if (announcer) announcer.textContent = "Please choose your primary subject area.";
          } else if (firstInvalidField) {
            firstInvalidField.focus();
          }
          return;
        }

        if (submitButton) submitButton.disabled = true;
        if (submitLabel) submitLabel.textContent = "Submitting...";

        const data = new FormData(form);
        const appliedRole = String(data.get("applied_role") || "").trim();
        const fullName = String(data.get("full_name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const phone = String(data.get("phone") || "").trim();
        const country = String(data.get("country") || "").trim();
        const cityRegion = String(data.get("city_region") || "").trim();
        const timezone = String(data.get("timezone") || "").trim();
        const workAuth = String(data.get("work_authorization") || "").trim();
        const specialties = data.getAll("specialty_tracks").map(String);
        const exactCourses = String(data.get("exact_courses") || "").trim();
        const formats = data.getAll("teaching_formats").map(String);
        const certStatus = String(data.get("certification_status") || "").trim();
        const certDetails = String(data.get("certification_details") || "").trim();
        const degree = String(data.get("highest_degree") || "").trim();
        const university = String(data.get("university_and_major") || "").trim();
        const yearsExp = String(data.get("years_experience") || "").trim();
        const profileUrl = String(data.get("profile_url") || "").trim();
        const trackRecord = String(data.get("teaching_track_record") || "").trim();
        const youtubeUrl = String(data.get("youtube_demo_url") || "").trim();
        const videoTopic = String(data.get("video_topic") || "").trim();
        const weeklyHours = String(data.get("weekly_hours") || "").trim();
        const stylusSetup = String(data.get("stylus_setup") || "").trim();
        const windows = data.getAll("schedule_windows").map(String);

        const endpoint = (form.getAttribute("data-endpoint") || "").trim();
        let deliveredViaEndpoint = false;

        if (endpoint) {
          try {
            const signal = typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
              ? AbortSignal.timeout(10000)
              : undefined;
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { Accept: "application/json" },
              body: data,
              ...(signal ? { signal } : {})
            });
            if (!res.ok) throw new Error("Submission failed (" + res.status + ")");
            deliveredViaEndpoint = true;
          } catch (_) {
            if (submitButton) submitButton.disabled = false;
            if (submitLabel) submitLabel.textContent = "Submit Mentor Application";
            if (submitError) {
              submitError.textContent =
                "We could not reach our application server just now. Please email ${escapeHtml(CONTACT_DETAILS.email)} directly or try again in a moment.";
              submitError.hidden = false;
              submitError.classList.remove("hidden");
            }
            return;
          }
        }

        const locationCombined = cityRegion + ", " + country + " (" + timezone + ")";
        const summaryRows = [
          ...(appliedRole ? [["Position Applied For", appliedRole, true]] : []),
          ["Applicant", fullName, false],
          ["Email & Phone", email + " \\u2022 " + phone, false],
          ["Location & Time Zone", locationCombined, false],
          ["Certification Status", certStatus + (certDetails ? " (" + certDetails + ")" : ""), false],
          ["Academic Background", degree + " \\u2022 " + university + " (" + yearsExp + ")", true],
          ["Primary Subject Area", specialties.join("; "), true],
          ["Exact Courses & Scores", exactCourses, true],
          ["YouTube Teaching Demo", youtubeUrl + " (" + videoTopic + ")", true],
          ["Weekly Availability", weeklyHours + (windows.length ? " \\u2022 " + windows.join(", ") : ""), false],
          ["Whiteboard Setup", stylusSetup, false]
        ];

        if (confirmSummary) {
          const nodes = summaryRows.map(([label, value, fullSpan]) => {
            const item = document.createElement("div");
            item.className =
              "rounded-2xl border border-emerald-500/20 bg-white/85 dark:bg-[#0b1222] px-4 py-3" +
              (fullSpan ? " sm:col-span-2" : "");
            const dt = document.createElement("dt");
            dt.className = "text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display";
            dt.textContent = label;
            const dd = document.createElement("dd");
            dd.className = "mt-1 font-semibold text-slate-900 dark:text-white break-words whitespace-pre-wrap";
            dd.textContent = value;
            item.append(dt, dd);
            return item;
          });
          confirmSummary.replaceChildren(...nodes);
        }

        const subject =
          "[Mentor Application] " + (appliedRole || exactCourses.slice(0, 60)) + " - " + fullName;
        const bodyLines = [
          "MENTOR APPLICATION - MASTER YOUR COURSES",
          "========================================",
          ...(appliedRole ? ["Position Applied For: " + appliedRole] : []),
          "Full Name: " + fullName,
          "Email: " + email,
          "Phone / WhatsApp: " + phone,
          "Location: " + cityRegion + ", " + country,
          "Time Zone: " + timezone,
          "Work / Contractor Eligibility: " + workAuth,
          "",
          "SPECIALTY & FORMATS",
          "Primary Subject Area: " + specialties.join("; "),
          "Exact Courses & Scores: " + exactCourses,
          "Formats of Interest: " + (formats.length ? formats.join(", ") : "1-on-1 Mentorship"),
          "",
          "CERTIFICATION & CREDENTIALS",
          "Certification Status: " + certStatus,
          ...(certDetails ? ["Certification / Credential Details: " + certDetails] : []),
          "Highest Degree: " + degree,
          "University & Major: " + university,
          "Years of Experience: " + yearsExp,
          ...(profileUrl ? ["LinkedIn / CV URL: " + profileUrl] : []),
          "",
          "YOUTUBE TEACHING DEMO",
          "YouTube URL: " + youtubeUrl,
          "Video Course & Topic: " + videoTopic,
          "",
          "AVAILABILITY & ONLINE SETUP",
          "Target Weekly Hours: " + weeklyHours,
          "Preferred Windows: " + (windows.length ? windows.join(", ") : "Flexible"),
          "Stylus / Whiteboard Setup: " + stylusSetup,
          "Background Check Readiness: Confirmed",
          "",
          "TEACHING TRACK RECORD & STUDENT OUTCOMES",
          trackRecord
        ].join("\\r\\n");

        latestApplicationPacket =
          "To: ${escapeHtml(CONTACT_DETAILS.email)}\\nSubject: " +
          subject +
          "\\n\\n" +
          bodyLines.replace(/\\r\\n/g, "\\n");

        if (mailtoLaunch) {
          mailtoLaunch.href =
            "mailto:${escapeHtml(CONTACT_DETAILS.email)}?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(bodyLines);
        }
        if (gmailLaunch) {
          const gmailUrl = new URL("https://mail.google.com/mail/");
          gmailUrl.searchParams.set("view", "cm");
          gmailUrl.searchParams.set("fs", "1");
          gmailUrl.searchParams.set("to", "${escapeHtml(CONTACT_DETAILS.email)}");
          gmailUrl.searchParams.set("su", subject);
          gmailUrl.searchParams.set("body", bodyLines);
          gmailLaunch.href = gmailUrl.toString();
        }

        if (deliveredViaEndpoint) {
          if (confirmBadge) confirmBadge.textContent = "Application Submitted";
          if (confirmCopy) {
            confirmCopy.textContent =
              "We have received your mentor application and YouTube teaching demo. Our academic team will review your materials within 3 to 5 business days.";
          }
          if (directDeliveryActions) {
            directDeliveryActions.hidden = true;
            directDeliveryActions.classList.add("hidden");
          }
        } else {
          if (confirmBadge) confirmBadge.textContent = "Application Ready to Send";
          if (directDeliveryActions) {
            directDeliveryActions.hidden = false;
            directDeliveryActions.classList.remove("hidden");
          }
        }

        if (submitLabel) submitLabel.textContent = "Submit Mentor Application";
        form.hidden = true;
        form.classList.add("hidden");
        if (confirmPanel) {
          confirmPanel.hidden = false;
          confirmPanel.classList.remove("hidden");
        }
        document.title = "Application Ready | " + defaultTitle;
        if (announcer) {
          announcer.textContent = deliveredViaEndpoint
            ? "Thank you. Your mentor application has been submitted."
            : "Thank you. Your mentor application packet is ready to send.";
        }
        confirmHeading?.focus();
      });

      editButton?.addEventListener("click", () => {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = "Submit Mentor Application";
        if (confirmPanel) {
          confirmPanel.hidden = true;
          confirmPanel.classList.add("hidden");
        }
        form.hidden = false;
        form.classList.remove("hidden");
        document.title = defaultTitle;
        document.getElementById("mentor-name")?.focus();
      });
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title,
    description,
    canonicalPath: "careers.html",
    noindex: false,
    jsonLd,
    extraHeadCss,
    bodyHtml,
    extraBodyScripts
  });
}
