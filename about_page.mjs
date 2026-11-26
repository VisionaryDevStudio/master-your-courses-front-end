import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { buildAboutPageGraph, CONTACT_DETAILS } from "./seo_schemas.mjs";

/*
 * About Us: one story, told in order.
 * 1. Who we are  2. Why we started (founder)  3. What we believe (3 pillars)
 * 4. How families learn with us  5. The people  6. Proof  7. Where we're headed + Calgary + FAQ + CTA
 *
 * Photos live in ./assets/about/. Web copies are cropped/compressed; the live-session
 * screenshot has the student chat blurred so no student names appear publicly.
 */

export const ABOUT_PHOTOS = Object.freeze({
  founder: { src: "./assets/about/founder-portrait.jpg?v=2", width: 765, height: 936 },
  session: { src: "./assets/about/live-session.jpg?v=2", width: 2000, height: 888 },
  office: { src: "./assets/about/calgary-office.jpg?v=2", width: 1280, height: 960 }
});

export const ABOUT_STATS = [
  { value: "2021", label: "Founded in Calgary" },
  { value: "1,200+", label: "Students taught across the U.S. & Canada" },
  { value: "98%", label: "Scored a 4 or 5 on AP exams" },
  { value: "77%", label: "Scored a 5 on AP exams" }
];

export const FOUNDER = {
  name: "Masoud Habibidavijani",
  title: "Founder & CEO",
  credentials: [
    "15 years teaching math, physics & computer science",
    "M.Sc. in Quantum Computing, University of Calgary",
    "Doctoral research at the Institute for Quantum Science & Technology",
    "B.Sc. double major in Chemical Engineering & Physics",
    "Peer-reviewed publications & Quantum Alberta projects",
    "Physics & Chemistry Olympiad medals"
  ]
};

export const FOUNDER_TIMELINE = [
  { mark: "Olympiads", text: "Physics & Chemistry medals" },
  { mark: "U of Calgary", text: "Quantum computing research" },
  { mark: "2021", text: "Founded Master Your Courses" },
  { mark: "Today", text: "1,200+ students taught" }
];

export const MYC_THREE_PILLARS = [
  {
    number: "01",
    pillar: "Strong Foundation",
    visionBadge: "Simpler",
    lead: "Understand why it works before memorizing formulas.",
    summary:
      "Memorized steps fall apart the moment an exam asks a question from a new angle. We check prerequisites early and break each unit into clear visual lessons and plain-English explanations, so the core concept clicks before the hard problems arrive.",
    tools: ["Diagnostic Checks", "Unit Video Lessons", "First-Principles Notes"],
    author: "Richard P. Feynman",
    portrait: "./assets/about/scientists/feynman.jpg",
    initials: "RF",
    credentials: "Nobel Laureate in Physics, Caltech",
    work: "What Do You Care What Other People Think?",
    quote: "I learned very early the difference between knowing the name of something and knowing something."
  },
  {
    number: "02",
    pillar: "Learning by Example",
    visionBadge: "More Personalized",
    lead: "Learn by doing, one worked example at a time.",
    summary:
      "As Stanford mathematician George Pólya put it, math is not a spectator sport. Inside our courses, students move from guided worked examples to application-heavy practice questions matched to their pace, building real exam fluency step by step.",
    tools: ["Step-by-Step Examples", "AP & Exam Question Banks", "Timed Mock Exams"],
    author: "Gian-Carlo Rota",
    portrait: "./assets/about/scientists/rota.jpg",
    initials: "GR",
    credentials: "Professor of Mathematics, MIT",
    work: "Ten Lessons I Wish I Had Been Taught",
    quote:
      "The student needs to develop an understanding, however partial and imperfect, by descriptions rather than definitions, by typical examples rather than grandiose theorems, by working out dozens of menial exercises."
  },
  {
    number: "03",
    pillar: "The Right Type of Support",
    visionBadge: "Highly Collaborative",
    lead: "Specialist mentors, mid-week help, and informed parents.",
    summary:
      "When a capable student struggles in a fast-paced class, it is almost never a lack of ability. Careful mentor matching, live interactive classes, portal chat between sessions, and clear parent updates give students the right conditions to succeed.",
    tools: ["Shared Digital Whiteboard", "Between-Class Portal Chat", "Parent Progress Updates"],
    author: "Benjamin S. Bloom",
    portrait: "./assets/about/scientists/bloom.jpg",
    initials: "BB",
    credentials: "Educational Psychologist, University of Chicago",
    work: "All Our Children Learning",
    quote:
      "What any person in the world can learn, almost all persons can learn if provided with appropriate prior and current conditions of learning."
  }
];

export const ABOUT_FORMATS = [
  {
    title: "1-on-1 Mentorship",
    text: "A dedicated specialist, a diagnostic study plan, and live weekly sessions built around one student’s goals, pace, and school calendar.",
    href: "./programs/1-on-1-mentorship.html",
    icon: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>'
  },
  {
    title: "Live Group Cohorts",
    text: "Interactive live cohorts that work through a full AP, SAT, or Olympiad syllabus together on a structured weekly schedule.",
    href: "./programs/live-cohorts.html",
    icon: '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M15 15.5a4.5 4.5 0 0 1 6 4.5"/>'
  },
  {
    title: "On-Demand Courses",
    text: "Self-paced unit videos, worked examples, and exam-style practice questions for students who want structured study on their own schedule.",
    href: "./programs/practice-courses.html",
    icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8.5 4 2-4 2z"/><path d="M8 21h8"/>'
  },
  {
    title: "Live Webinars",
    text: "Seasonal exam review sessions, FRQ walkthroughs, and live Q&As hosted by our mentors for students and parents.",
    href: "./workshops/index.html",
    icon: '<path d="M4 10v4"/><path d="M8 7v10"/><path d="M12 4v16"/><path d="M16 7v10"/><path d="M20 10v4"/>'
  }
];

export const PLATFORM_INFRASTRUCTURE = [
  {
    title: "Readiness Diagnostics",
    text: "Spots missing prerequisites early so students focus on the topics that actually move their grade."
  },
  {
    title: "Unit Video Library",
    text: "Short, topic-by-topic lessons to preview upcoming school chapters or review before a test."
  },
  {
    title: "Exam-Level Question Banks",
    text: "Application-focused multiple-choice and free-response problems modeled on real teacher tests and official exams."
  },
  {
    title: "Portal Chat & Parent Updates",
    text: "Direct mentor messaging between classes when homework questions come up, plus clear updates for parents."
  }
];

export const ABOUT_SUBJECTS = [
  { label: "AP Courses", href: "./programs/ap-prep.html" },
  { label: "Digital SAT & ACT", href: "./programs/sat-act-prep.html" },
  { label: "Math & Science Olympiads", href: "./programs/competition-prep.html" },
  { label: "IB Diploma", href: "./programs/ib-diploma-prep.html" },
  { label: "MCAT & DAT", href: "./programs/mcat-dat-prep.html" },
  { label: "University STEM Courses", href: "./programs/university-tutoring.html" }
];

export const ABOUT_FACULTY_LEADERS = [
  {
    name: "Zoey",
    role: "AP Biology & Science Specialist",
    portrait: "./mentors/zoey-card.webp",
    portraitSrcset: "./mentors/zoey-card-400.webp 400w, ./mentors/zoey-card.webp 800w",
    portraitSize: [800, 1000],
    alt: "Portrait of Zoey, AP Biology and science specialist",
    credentials: ["2025–26 National Virtual Teacher of the Year", "Master’s, Johns Hopkins University (4.0 GPA)"],
    bio: "Builds clear, step-by-step biology lessons and experimental FRQ strategies that help students replace memorization with lasting confidence."
  },
  {
    name: "Dr. Hossein Piri",
    role: "Quantitative Sciences, Math & AI Mentor",
    portrait: "./mentors/piri-card.webp",
    portraitSrcset: "./mentors/piri-card.webp 256w",
    portraitSize: [256, 320],
    alt: "Portrait of Dr. Hossein Piri, quantitative sciences, math and AI mentor",
    credentials: ["Killam Teaching Award, UBC", "Dean’s Research Scholar & 40 Under 40 (2026)"],
    bio: "An award-winning UBC instructor and quantitative researcher who designs problem sets and coaches students to work through tough math and statistics from first principles."
  },
  {
    name: "Dr. Sherri Sadr",
    role: "Pre-Health Science Mentor",
    portrait: "./mentors/sherri-card.webp",
    portraitSrcset: "./mentors/sherri-card-400.webp 400w, ./mentors/sherri-card.webp 800w",
    portraitSize: [800, 1000],
    alt: "Portrait of Dr. Sherri Sadr, pre-health science mentor",
    credentials: ["Doctor of Dental Medicine (DMD), UBC", "Research Experience (REX) Mentor, UBC"],
    bio: "Draws on clinical training and years of UBC undergraduate research mentorship to guide students in chemistry, biology, and high-stakes exam prep."
  }
];

export const MENTOR_SELECTION_STEPS = [
  { title: "Teaching Video Audition", text: "Every applicant submits a recorded whiteboard lesson reviewed for clarity, pacing, and how well they explain hard ideas." },
  { title: "Faculty Interview", text: "Our academic team tests subject depth and sees how candidates spot and clear up student misconceptions live." },
  { title: "Credential & Background Check", text: "Academic degrees, teaching credentials, and background checks are verified before any mentor meets a student." },
  { title: "One Specialty Per Mentor", text: "Mentors only teach within their core subject area, so students always learn from a true specialist." }
];

export const FOUNDER_PULL_QUOTE = {
  name: "Parsati Maji",
  role: "Parent of a High School Student • Facebook Review",
  avatar: "./testimonies/parsati.jpg",
  avatarClass: "object-cover scale-[1.7] origin-[62%_22%]",
  quote:
    "Masoud is very soft spoken & sincere, dedicated and consistent with his teachings. He tries to understand the problems behind the grades and creates strategies to fix them."
};

export const ABOUT_PROOF_VOICES = [
  {
    name: "Shivam Maji",
    role: "AP Calculus BC & AP Chemistry Student",
    source: "Google & Facebook Review",
    badge: "C to A & B to A",
    avatar: "./testimonies/shivamfacebookphoto.jpg",
    avatarClass: "object-cover",
    initials: "SM",
    quote:
      "Enrolling in Master Your Courses’ Grade Boost Program for AP Chemistry and AP Calculus BC was a game-changer for me. I experienced a remarkable improvement in my grades, going from a C to an A in AP Calculus BC and from a B to an A in AP Chemistry. The tutors well exceeded my expectations by providing personalized attention, comprehensive notes, and challenging homework that filled my learning gaps."
  },
  {
    name: "Bobby Kapoor",
    role: "AP Physics Student",
    source: "Trustpilot Review",
    badge: "Practice Bank & Chat",
    avatar: "",
    initials: "BK",
    quote:
      "MasterYourCourses gave me questions that looked just like my teacher’s, heavy on application, and the chat feature meant I could get help even when class wasn’t in session. My grade rose fast, and those tough AP problems finally started to make sense."
  },
  {
    name: "Arushi Ajmera",
    role: "AP Biology Student",
    source: "Google & Trustpilot Review",
    badge: "Unit Videos & Practice",
    avatar: "",
    initials: "AA",
    quote:
      "My tutor, Emily, has a clear passion for teaching and even goes overtime to further explain certain topics I have difficulties with. There are also videos available for each unit and a multitude of practice papers and questions to go through for each unit, which is another great resource for me to review from."
  }
];

export const ABOUT_FAQS = [
  {
    question: "How is Master Your Courses different from a traditional tutoring agency?",
    answer:
      "Most agencies introduce you to an hourly tutor and leave the rest up to individual sessions. Master Your Courses combines specialist mentors with our own online learning platform, including diagnostic checks, unit-by-unit video lessons, exam-level practice banks, and between-class mentor chat, while keeping parents updated along the way."
  },
  {
    question: "What online resources do students get alongside live classes?",
    answer:
      "Depending on the program, students get structured unit videos, worked examples, application-focused practice sets and mock exams, shared digital whiteboards during class, and direct portal chat so they can ask their mentor questions between sessions."
  },
  {
    question: "Who are your mentors?",
    answer:
      "Fewer than 3% of applicants join our faculty. Our team includes certified teachers, university researchers, doctors, and Olympiad medalists, among them a 2025–26 National Virtual Teacher of the Year and a UBC Killam Teaching Award recipient. Every mentor teaches strictly within their primary subject specialty."
  },
  {
    question: "Where are you based, and where do your students live?",
    answer:
      "Master Your Courses Inc. is headquartered in downtown Calgary, Alberta (Suite 3016, Canada Trust Centre, 3000-421 7th Avenue SW). All classes and course materials are online, and most of our 1,200+ students live across the United States and Canada."
  }
];

const ICON_CHECK =
  '<svg aria-hidden="true" class="w-4 h-4 shrink-0 mt-0.5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const ICON_ARROW =
  '<svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const STARS = `<div class="flex gap-0.5" role="img" aria-label="5 out of 5 stars">${Array.from({ length: 5 })
  .map(
    () =>
      '<svg aria-hidden="true" class="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
  )
  .join("")}</div>`;

// One icon per founder credential, in FOUNDER.credentials order
const CREDENTIAL_ICONS = [
  '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
  '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  '<path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 2h4l2 5 2-5h4l-2.5 8"/><path d="m12 12.5.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>'
];

const eyebrow = (text, tone = "indigo") => {
  const tones = {
    indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    emerald: "bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300",
    onDark: "bg-white/10 border-white/15 text-indigo-200"
  };
  return `<span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${tones[tone]} text-xs font-extrabold uppercase tracking-widest font-display">${text}</span>`;
};

const railDots = (name, count, hideClass, tone = "light") =>
  `<div data-rail-dots="${name}" aria-hidden="true" class="about-rail-dots ${tone === "dark" ? "about-rail-dots--dark " : ""}mt-5 flex justify-center gap-2 ${hideClass}">${Array.from(
    { length: count },
    (_, i) => `<span${i === 0 ? " data-active" : ""}></span>`
  ).join("")}</div>`;

export function renderAboutPage() {
  const title = "About Us";
  const description =
    "Founded in Calgary in 2021, Master Your Courses combines an online learning platform with specialist mentors to help 1,200+ students master AP, SAT/ACT, Olympiad, IB, and MCAT/DAT courses.";

  const jsonLd = buildAboutPageGraph({
    routePath: "about.html",
    breadcrumb: ["About Us"],
    title: "About Master Your Courses",
    description,
    faqs: ABOUT_FAQS
  });

  const extraHeadCss = `
    /* Balanced headings and orphan-free paragraphs */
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

    /* Internal release controls are not part of the public About experience. */
    #phase-switcher-dock {
      display: none !important;
    }

    /* One display type scale for the whole page */
    main section h2 {
      letter-spacing: -0.022em;
    }
    #main-heading {
      letter-spacing: -0.028em;
    }

    /* Opt-in scroll reveals: static by default, animated only when motion is welcome.
       Each element reveals as it enters the viewport (not the whole section at once). */
    @media (prefers-reduced-motion: no-preference) {
      .about-reveal-ready [data-about-reveal]:not(.is-revealed) {
        opacity: 0;
        translate: 0 12px;
      }
      .about-reveal-ready [data-about-reveal] {
        transition:
          opacity 450ms ease-out,
          translate 450ms ease-out;
        transition-delay: var(--reveal-delay, 0ms);
      }

      /* Hero entrance on load: one short, calm settle */
      @keyframes about-rise {
        from { opacity: 0; translate: 0 12px; }
        to { opacity: 1; translate: 0 0; }
      }
      @keyframes about-fade {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      [data-hero-in] {
        animation: about-rise 550ms ease-out both;
        animation-delay: var(--in-delay, 0ms);
      }
      [data-hero-photo] {
        animation: about-rise 650ms ease-out 150ms both;
      }
      [data-hero-chip] {
        animation: about-fade 450ms ease-out 500ms both;
      }
      @keyframes about-pulse {
        0% { box-shadow: 0 0 0 0 rgb(16 185 129 / 0.55); }
        70%, 100% { box-shadow: 0 0 0 7px rgb(16 185 129 / 0); }
      }
      .live-pulse {
        animation: about-pulse 1.8s ease-out infinite;
      }

      /* Quiet hover lift for interactive cards */
      .about-lift {
        transition: translate 300ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease;
      }
      .about-lift:hover {
        translate: 0 -4px;
        box-shadow: 0 22px 44px -22px rgb(49 46 129 / 0.35);
      }
      .about-lift:hover .about-nudge {
        translate: 3px 0;
      }
      .about-nudge {
        transition: translate 250ms ease;
      }
      .about-zoom img {
        transition: scale 700ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .about-zoom:hover img {
        scale: 1.04;
      }

      /* FAQ answer eases in */
      @keyframes about-faq-in {
        from { opacity: 0; translate: 0 -4px; }
        to { opacity: 1; translate: 0 0; }
      }
      .about-faq-item[open] > p {
        animation: about-faq-in 320ms ease both;
      }
    }

    /* Pillar accents tie back to the hero words */
    .pillar-card {
      --accent: #4f46e5;
      --accent-soft: rgb(79 70 229 / 0.1);
    }
    .pillar-card[data-tone="violet"] {
      --accent: #7c3aed;
      --accent-soft: rgb(124 58 237 / 0.1);
    }
    .pillar-card[data-tone="emerald"] {
      --accent: #047857; /* emerald-700: AA contrast for the small lead text */
      --accent-soft: rgb(5 150 105 / 0.1);
    }
    .dark .pillar-card {
      --accent: #818cf8;
      --accent-soft: rgb(129 140 248 / 0.14);
    }
    .dark .pillar-card[data-tone="violet"] {
      --accent: #a78bfa;
      --accent-soft: rgb(167 139 250 / 0.14);
    }
    .dark .pillar-card[data-tone="emerald"] {
      --accent: #34d399;
      --accent-soft: rgb(52 211 153 / 0.13);
    }
    .pillar-accent {
      color: var(--accent);
    }
    /* Scientist portraits: accent ring separated by a gap matching the surface behind */
    .scientist-photo {
      box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px var(--accent);
    }
    .dark .scientist-photo {
      box-shadow: 0 0 0 3px #0b1222, 0 0 0 5px var(--accent);
    }
    @media (min-width: 1024px) {
      .pillar-card .scientist-photo {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 10%, #ffffff), 0 0 0 5px var(--accent);
      }
      .dark .pillar-card .scientist-photo {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, #0b1222), 0 0 0 5px var(--accent);
      }
    }
    .scientist-monogram {
      background: var(--accent);
      color: #ffffff;
    }
    .dark .scientist-monogram {
      color: #0b1222;
    }
    .pillar-badge {
      color: var(--accent);
      background: var(--accent-soft);
    }
    .pillar-number {
      color: var(--accent);
      opacity: 0.22;
    }
    @media (min-width: 1024px) {
      .pillar-quote {
        background: var(--accent-soft);
      }
    }

    /* Mentor selection: connector line between steps on wide screens */
    @media (min-width: 1024px) {
      .select-steps {
        position: relative;
      }
      .select-steps::before {
        content: "";
        position: absolute;
        top: calc(1rem - 1px);
        left: 1rem;
        right: calc(25% - 1.5rem);
        height: 2px;
        border-radius: 9999px;
        background: linear-gradient(90deg, #6366f1, #8b5cf6 55%, #10b981);
        opacity: 0.55;
      }
    }


    /* Mobile swipe rails (pillars, mentors, reviews) */
    .about-rail {
      scrollbar-width: none;
      overscroll-behavior-x: contain;
    }
    .about-rail::-webkit-scrollbar {
      display: none;
    }
    .about-rail-dots > span {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 9999px;
      background: rgb(148 163 184 / 0.45);
      transition: width 220ms ease, background-color 220ms ease;
    }
    .about-rail-dots > span[data-active] {
      width: 1.5rem;
      background: #4f46e5;
    }
    .dark .about-rail-dots > span[data-active],
    .about-rail-dots--dark > span[data-active] {
      background: #818cf8;
    }
    .about-rail-dots--dark > span {
      background: rgb(255 255 255 / 0.22);
    }

    /* Founder timeline: fully lit by default; progressive only while scroll-tracking */
    .story-timeline-fill {
      width: calc(75% * var(--story-progress, 1));
      transition: width 140ms linear;
    }
    .tl-dot {
      background: #4f46e5;
      border: 2px solid #4f46e5;
      box-shadow: 0 0 0 4px rgb(99 102 241 / 0.15);
      transition: background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease;
    }
    .dark .tl-dot {
      background: #818cf8;
      border-color: #818cf8;
    }
    .tl-label {
      transition: opacity 300ms ease;
    }
    .story-timeline.is-tracking .tl-step:not(.is-lit) .tl-dot {
      background: #ffffff;
      border-color: rgb(148 163 184 / 0.7);
      box-shadow: none;
    }
    .dark .story-timeline.is-tracking .tl-step:not(.is-lit) .tl-dot {
      background: #0b1222;
      border-color: rgb(148 163 184 / 0.4);
    }
    .story-timeline.is-tracking .tl-step:not(.is-lit) .tl-label {
      opacity: 0.45;
    }

    /* Goals timeline that draws as you scroll */
    .goal-dot {
      transition: background-color 320ms ease, color 320ms ease, box-shadow 320ms ease;
    }
    .goal-dot.is-lit {
      background: var(--dot);
      color: #ffffff;
      box-shadow: 0 0 0 6px color-mix(in srgb, var(--dot) 18%, transparent);
    }
    [data-goal-fill] {
      transition: height 140ms linear;
    }

    @media (prefers-reduced-motion: no-preference) {
      /* Pillar deck: covered cards recede slightly */
      @media (min-width: 1024px) {
        .pillar-card {
          scale: var(--stack-scale, 1);
          transform-origin: 50% 0;
        }
        .pillar-card [data-stack-content] {
          opacity: calc(1 - var(--stack-dim, 0));
        }
      }
    }

    /* FAQ disclosures */
    .about-faq-item summary {
      list-style: none;
    }
    .about-faq-item summary::-webkit-details-marker {
      display: none;
    }
    .about-faq-item[open] .about-faq-chevron {
      transform: rotate(180deg);
    }
  `;

  const bodyHtml = `
    <!-- 1. Who we are -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <nav aria-label="Breadcrumb" class="text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
          <a href="./index.html" class="hover:text-brand transition-colors">Home</a>
          <span aria-hidden="true" class="text-slate-400">/</span>
          <span class="text-slate-900 dark:text-white font-bold" aria-current="page">About Us</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6">
            <h1 id="main-heading" tabindex="-1" data-hero-in class="text-[2.5rem] sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] font-black font-display leading-[1.06] text-slate-950 dark:text-white">
              Making Learning <span class="text-brand">Simpler</span>, More <span class="text-accent">Personalized</span>, and Highly <span class="text-emerald-600 dark:text-emerald-400">Collaborative</span>
            </h1>
            <p data-hero-in style="--in-delay: 120ms;" class="mt-7 text-base sm:text-lg text-slate-700 dark:text-zinc-200 leading-[1.7] max-w-xl">
              Classroom education has changed remarkably little over the past century. Founded in Calgary in 2021, Master Your Courses was built to change that and help every student reach their full potential.
            </p>
            <p data-hero-in style="--in-delay: 220ms;" class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-[1.7] max-w-xl">
              We combine a structured online learning platform with live instruction from specialist educators. Students get diagnostic checks, unit-by-unit video lessons, exam-level practice banks, and between-class mentor chat across AP, IB, Digital SAT/ACT, Math and Science Olympiads, university STEM, and MCAT/DAT.
            </p>
            <div data-hero-in style="--in-delay: 320ms;" class="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <button type="button" data-open-consultation class="min-h-[48px] px-7 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-black font-display text-base shadow-lg inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
                <span>Book a Consultation</span>${ICON_ARROW}
              </button>
              <a href="#our-story" class="min-h-[48px] px-6 py-3.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/85 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                <span>Read Our Story</span>
              </a>
            </div>
          </div>

          <!-- Hero photo: real live class, shown uncropped (student chat blurred for privacy) -->
          <div class="lg:col-span-6 relative">
            <figure class="relative sm:pb-9">
              <div data-hero-photo class="rounded-[1.5rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 shadow-[0_30px_60px_-30px_rgb(15_23_42/0.22)] ring-1 ring-black/[0.03] overflow-hidden">
                <div class="flex items-center justify-between gap-2.5 px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="flex gap-1.5 shrink-0" aria-hidden="true">
                      <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                    </span>
                    <span class="text-xs font-semibold text-slate-600 dark:text-zinc-400 truncate">Live AP Biology class with Zoey • Practice FRQ</span>
                  </div>
                  <span class="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold font-display shrink-0"><span aria-hidden="true" class="live-pulse w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Live Session</span>
                </div>
                <img src="${ABOUT_PHOTOS.session.src}" alt="Zoey teaching a live AP Biology class, annotating a practice free-response question about protein transport" width="${ABOUT_PHOTOS.session.width}" height="${ABOUT_PHOTOS.session.height}" fetchpriority="high" class="w-full h-auto block bg-slate-100 dark:bg-zinc-900" />
              </div>
              <figcaption data-hero-chip class="relative -mt-5 mx-3 sm:mx-0 sm:mt-0 sm:absolute sm:left-6 sm:bottom-0 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-white/10 shadow-xl px-4 py-3 flex items-center gap-3">
                <span class="flex -space-x-2.5 shrink-0" aria-hidden="true">
                  ${ABOUT_FACULTY_LEADERS.map(
                    leader =>
                      `<img src="${escapeHtml(leader.portrait.replace("-card.webp", leader.portraitSrcset.includes("-card-400") ? "-card-400.webp" : "-card.webp"))}" alt="" width="36" height="36" class="w-9 h-9 rounded-full object-cover object-[50%_28%] ring-2 ring-white dark:ring-navy-900 bg-slate-200" />`
                  ).join("")}
                </span>
                <span class="min-w-0">
                  <span class="block text-sm font-black font-display text-slate-950 dark:text-white">Online Platform + Live Specialists</span>
                  <span class="block text-xs text-slate-600 dark:text-zinc-400">Unit videos, practice banks &amp; mentor chat</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl data-hero-in style="--in-delay: 420ms;" class="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-y-10 [&>div]:border-slate-200/90 dark:[&>div]:border-white/10 [&>div:nth-child(odd)]:border-r [&>div:nth-child(odd)]:pr-5 [&>div:nth-child(even)]:pl-5 lg:[&>div]:px-8 lg:[&>div:first-child]:pl-0 lg:[&>div:nth-child(2)]:border-r">
          ${ABOUT_STATS.map((stat, idx) => {
            const accent = [
              "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300",
              "bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
              "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
              "bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300"
            ][idx] || "bg-indigo-500/10 text-indigo-600";
            const icon = [
              '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h3v3H8z"/>',
              '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M15 15.5a4.5 4.5 0 0 1 6 4.5"/>',
              '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7"/>',
              '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>'
            ][idx] || "";
            const m = /^\d{4}$/.test(stat.value) ? null : /^([\d,]+)(.*)$/.exec(stat.value);
            const countAttr = m ? ` data-count="${m[1].replace(/,/g, "")}" data-count-suffix="${escapeHtml(m[2])}"` : "";
            return `
          <div class="flex flex-col">
            <span aria-hidden="true" class="order-first w-11 h-11 rounded-2xl inline-flex items-center justify-center mb-4 ${accent}"><svg class="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span>
            <dt class="text-sm text-slate-600 dark:text-zinc-400 leading-snug">${escapeHtml(stat.label)}</dt>
            <dd${countAttr} class="order-first text-3xl sm:text-[2.6rem] font-black font-display tabular-nums tracking-tight text-slate-950 dark:text-white mb-1.5 leading-none pt-1">${escapeHtml(stat.value)}</dd>
          </div>`;
          }).join("")}
        </dl>
        <p data-hero-in style="--in-delay: 480ms;" class="mt-4 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed max-w-5xl">
          AP figures reflect official May scores reported by our students. Beyond AP exams, our students have raised school grades from Cs to As, gained 300+ SAT points, earned AIME and USAPhO distinctions, and gone on to MIT, Stanford, Johns Hopkins, NYU, U of T, UBC, and Waterloo. <a href="./results.html" class="font-semibold text-brand hover:underline">See student results &rarr;</a>
        </p>
      </div>
    </section>

    <!-- 2. Our story: the founder (sticky portrait + scroll-linked timeline + guided reading) -->
    <section id="our-story" data-about-reveal-group aria-labelledby="our-story-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10 scroll-mt-24">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div class="lg:col-span-5 lg:sticky lg:top-28 max-w-md mx-auto lg:max-w-none w-full">
          <figure data-about-reveal>
            <div class="overflow-hidden rounded-[2rem] border border-slate-200/90 dark:border-white/10 shadow-xl bg-slate-200 dark:bg-navy-900">
              <img src="${ABOUT_PHOTOS.founder.src}" alt="Portrait of ${escapeHtml(FOUNDER.name)}, founder and CEO of Master Your Courses" width="${ABOUT_PHOTOS.founder.width}" height="${ABOUT_PHOTOS.founder.height}" loading="lazy" class="founder-photo w-full aspect-[4/5] lg:aspect-auto lg:h-[min(32rem,calc(100vh-19rem))] object-cover object-top block" />
            </div>
            <figcaption class="mt-4 flex flex-wrap items-baseline justify-center lg:justify-between gap-x-3 gap-y-0.5 text-center lg:text-left">
              <span class="text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(FOUNDER.name)}</span>
              <span class="text-sm font-semibold text-brand">${escapeHtml(FOUNDER.title)}</span>
            </figcaption>
          </figure>

          <div data-story-timeline class="story-timeline mt-6 pt-5 border-t border-slate-300/60 dark:border-white/10">
            <p class="sr-only">Milestones in ${escapeHtml(FOUNDER.name)}’s path to founding Master Your Courses</p>
            <div class="relative">
              <span aria-hidden="true" class="absolute left-[12.5%] right-[12.5%] top-[7px] h-0.5 rounded-full bg-slate-200 dark:bg-white/10"></span>
              <span aria-hidden="true" class="story-timeline-fill absolute left-[12.5%] top-[7px] h-0.5 rounded-full bg-indigo-500 dark:bg-indigo-400"></span>
              <ol class="relative grid grid-cols-4 gap-1.5">
                ${FOUNDER_TIMELINE.map(
                  step => `
                <li data-tl-step class="tl-step text-center">
                  <span aria-hidden="true" class="tl-dot block mx-auto w-4 h-4 rounded-full"></span>
                  <span class="tl-label block mt-2 text-xs font-black font-display text-slate-950 dark:text-white">${escapeHtml(step.mark)}</span>
                  <span class="tl-label block mt-0.5 text-xs leading-snug text-slate-500 dark:text-zinc-400">${escapeHtml(step.text)}</span>
                </li>`
                ).join("")}
              </ol>
            </div>
          </div>
        </div>

        <div data-story-col class="lg:col-span-7">
          ${eyebrow("Our Story")}
          <h2 id="our-story-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
            Started by a Quantum Researcher Who Saw Why Bright Students Get Stuck
          </h2>
          <div data-story-flow class="story-flow mt-6 space-y-5 text-base sm:text-lg text-slate-700 dark:text-zinc-300 leading-relaxed">
            <p>Master Your Courses was founded in 2021 by ${escapeHtml(FOUNDER.name)}, a quantum computing researcher and Olympiad medalist with 15 years of experience teaching math, physics, and computer science.</p>
            <p>Through Physics and Chemistry Olympiads, a double major in chemical engineering and physics, and doctoral research in quantum computing at the University of Calgary, Masoud saw how manageable difficult subjects become once you understand them from first principles. Teaching university courses from classical mechanics to quantum physics, he also saw the opposite: capable students falling behind because they had been trained to memorize steps instead of understanding why they work.</p>
            <p>Rather than starting a traditional tutoring agency, he set out to build a structured learning platform paired with specialist mentors, bringing unit video lessons, worked examples, application-level practice sets, and mid-week mentor chat together in one place. Today, Master Your Courses has taught more than 1,200 students across the United States, Canada, and abroad.</p>
          </div>

          <ul role="list" data-about-reveal class="mt-10 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 border-t border-slate-300/60 dark:border-white/10">
            ${FOUNDER.credentials
              .map(
                (cred, idx) =>
                  `<li class="flex items-center gap-3.5 py-3.5 border-b border-slate-300/60 dark:border-white/10 text-sm sm:text-[15px] font-semibold text-slate-800 dark:text-zinc-200 leading-snug">
              <span aria-hidden="true" class="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center shrink-0"><svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${CREDENTIAL_ICONS[idx % CREDENTIAL_ICONS.length]}</svg></span>
              <span>${escapeHtml(cred)}</span>
            </li>`
              )
              .join("")}
          </ul>

          <figure data-about-reveal class="relative mt-12 pl-7 sm:pl-10">
            <span aria-hidden="true" class="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-emerald-500"></span>
            <blockquote class="text-xl sm:text-2xl font-semibold font-display text-slate-900 dark:text-white leading-snug">
              <p>&ldquo;${escapeHtml(FOUNDER_PULL_QUOTE.quote)}&rdquo;</p>
            </blockquote>
            <figcaption class="mt-4 flex items-center gap-3">
              <span class="w-10 h-10 rounded-full overflow-hidden bg-slate-200 dark:bg-zinc-800 shrink-0">
                <img src="${escapeHtml(FOUNDER_PULL_QUOTE.avatar)}" alt="" width="40" height="40" loading="lazy" class="w-full h-full ${escapeHtml(FOUNDER_PULL_QUOTE.avatarClass)}" />
              </span>
              <span>
                <span class="block text-sm font-bold text-slate-950 dark:text-white">${escapeHtml(FOUNDER_PULL_QUOTE.name)}</span>
                <span class="block text-xs text-slate-600 dark:text-zinc-400">${escapeHtml(FOUNDER_PULL_QUOTE.role)}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 2B. Why Education Needed a Rethink: Old Way vs. The Master Your Courses Way -->
    <section id="why-we-built-myc" data-about-reveal-group aria-labelledby="why-myc-heading" class="surface-hero surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div data-about-reveal class="max-w-3xl mb-10 sm:mb-14">
          ${eyebrow("Old Way vs. New Way")}
          <h2 id="why-myc-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
            Why Traditional Classrooms and Hourly Tutoring Fall Short
          </h2>
          <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            Most academic help still works the way it did decades ago: a tutor asks what homework is due tomorrow, helps finish the worksheet, and logs off until next week. We built Master Your Courses as a complete learning system.
          </p>
        </div>

        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <span aria-hidden="true" class="hidden lg:inline-flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/15 shadow-xl items-center justify-center text-sm font-black font-display tracking-wider text-slate-500 dark:text-zinc-300">VS</span>
          <!-- The Old Way -->
          <article data-about-reveal class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] p-7 sm:p-10 flex flex-col">
            <header class="pb-5 mb-6 border-b border-slate-200/80 dark:border-white/10">
              <span class="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display"><span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                The Old Way
              </span>
              <h3 class="mt-2 text-xl sm:text-2xl font-black font-display text-slate-700 dark:text-zinc-200">
                One-Speed Classrooms &amp; Hourly Tutoring
              </h3>
            </header>
            <ul role="list" class="space-y-4 text-[15px] sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-slate-200/90 dark:bg-white/10 text-slate-600 dark:text-zinc-400 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&times;</span>
                <span><strong class="font-bold text-slate-900 dark:text-white">Fixed classroom pace:</strong> Thirty students move through dense units at one speed, so small gaps quietly pile up before midterms.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-slate-200/90 dark:bg-white/10 text-slate-600 dark:text-zinc-400 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&times;</span>
                <span><strong class="font-bold text-slate-900 dark:text-white">Memorizing steps without intuition:</strong> Students cram formulas that fall apart as soon as an exam phrases a problem in an unfamiliar way.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-slate-200/90 dark:bg-white/10 text-slate-600 dark:text-zinc-400 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&times;</span>
                <span><strong class="font-bold text-slate-900 dark:text-white">Ad-hoc homework help:</strong> Disconnected weekly sessions focus on tonight’s worksheet with no curriculum, no diagnostics, and no long-term plan.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-slate-200/90 dark:bg-white/10 text-slate-600 dark:text-zinc-400 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&times;</span>
                <span><strong class="font-bold text-slate-900 dark:text-white">No support between lessons:</strong> Students get stuck alone mid-week, and parents only find out how things went after test scores come back.</span>
              </li>
            </ul>
          </article>

          <!-- The Master Your Courses Way -->
          <article data-about-reveal style="--reveal-delay: 100ms;" class="rounded-[2rem] border border-white/10 bg-navy-950 text-white p-7 sm:p-10 shadow-[0_30px_60px_-30px_rgb(15_23_42/0.5)] relative overflow-hidden flex flex-col xl:scale-[1.02]">
            <header class="relative z-10 pb-5 mb-6 border-b border-white/10">
              <span class="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-200/80 font-display"><span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-emerald-300/70"></span>
                The New Way &bull; Master Your Courses
              </span>
              <h3 class="mt-1.5 text-xl sm:text-2xl font-black font-display text-white">
                Structured Platform + Specialist Mentors
              </h3>
            </header>
            <ul role="list" class="relative z-10 space-y-4 text-[15px] sm:text-base text-zinc-200 leading-relaxed">
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-white/[0.07] text-emerald-200 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&#10003;</span>
                <span><strong class="font-bold text-white">Simpler from first principles:</strong> Short unit videos, clear notes, and step-by-step derivations make difficult topics click before practice begins.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-white/[0.07] text-emerald-200 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&#10003;</span>
                <span><strong class="font-bold text-white">Personalized to real gaps:</strong> Diagnostic checks and exam-level MCQ and FRQ banks focus each week’s work on what your student actually needs.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-white/[0.07] text-emerald-200 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&#10003;</span>
                <span><strong class="font-bold text-white">Collaborative all week:</strong> Interactive shared whiteboards in live classes plus mentor Q&amp;A chat in our portal when questions come up mid-week.</span>
              </li>
              <li class="flex items-start gap-3.5">
                <span aria-hidden="true" class="w-6 h-6 rounded-full bg-white/[0.07] text-emerald-200 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">&#10003;</span>
                <span><strong class="font-bold text-white">Clear visibility for parents:</strong> Regular progress updates, mock exam checkpoints, and advisor check-ins keep families in the loop all semester.</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. What we believe: the three pillars (stacking deck on desktop, swipe rail on mobile) -->
    <section id="pedagogical-foundations" data-about-reveal-group aria-labelledby="three-pillars-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div data-about-reveal class="max-w-3xl mb-10 sm:mb-14">
          ${eyebrow("Our Three Pillars")}
          <h2 id="three-pillars-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
            Three Principles Behind Every Course
          </h2>
          <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            Every video lesson, practice bank, and live class we build comes back to three truths about how students master challenging subjects.
          </p>
        </div>

        <div data-about-rail="pillars" role="region" aria-label="Our three pillars" tabindex="0" class="about-rail flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 pb-3 lg:flex-col lg:gap-10 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
          ${MYC_THREE_PILLARS.map(
            (item, idx) => `
          <article data-about-reveal data-pillar-card data-tone="${["indigo", "violet", "emerald"][idx] || "indigo"}" style="--reveal-delay: ${idx * 80}ms; --stack-top: calc(7.5rem + ${idx * 1.5}rem);" class="pillar-card relative overflow-hidden shrink-0 w-[86%] sm:w-[70%] lg:w-full snap-start lg:sticky lg:top-[var(--stack-top)] rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-8 lg:p-3 lg:pl-12 shadow-sm lg:shadow-[0_-16px_48px_-28px_rgb(15_23_42/0.45)] flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-stretch">
            <div data-stack-content class="lg:col-span-7 lg:py-9">
              <span class="pillar-badge inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider font-display mb-4">${escapeHtml(item.visionBadge)}</span>
              <div class="flex items-baseline gap-4">
                <span aria-hidden="true" class="pillar-number text-5xl lg:text-[4.25rem] font-black font-display tabular-nums leading-none">${escapeHtml(item.number)}</span>
                <h3 class="text-2xl lg:text-3xl font-black font-display text-slate-950 dark:text-white leading-tight">${escapeHtml(item.pillar)}</h3>
              </div>
              <p class="pillar-accent mt-4 text-base lg:text-lg font-bold font-display">${escapeHtml(item.lead)}</p>
              <p class="mt-2.5 text-[15px] lg:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">${escapeHtml(item.summary)}</p>
              <ul role="list" class="mt-6 mb-6 lg:mb-0 flex flex-wrap gap-2">
                ${item.tools
                  .map(
                    tool =>
                      `<li class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-xs font-bold text-slate-700 dark:text-zinc-200 font-display"><span aria-hidden="true" class="pillar-badge w-1.5 h-1.5 rounded-full" style="background: var(--accent);"></span><span>${escapeHtml(tool)}</span></li>`
                  )
                  .join("")}
              </ul>
            </div>
            <figure data-stack-content class="pillar-quote lg:col-span-5 mt-auto lg:mt-0 pt-5 lg:p-9 border-t lg:border-t-0 border-slate-200/80 dark:border-white/10 lg:rounded-[1.5rem] lg:flex lg:flex-col lg:justify-center">
              <svg aria-hidden="true" class="pillar-accent hidden lg:block w-8 h-8 mb-3 opacity-60" viewBox="0 0 24 24" fill="currentColor"><path d="M9.6 6C6.5 7.3 4.5 10 4.5 13.4V18h6v-6h-3c0-2 1.3-3.6 3.2-4.4zm9 0c-3.1 1.3-5.1 4-5.1 7.4V18h6v-6h-3c0-2 1.3-3.6 3.2-4.4z"/></svg>
              <blockquote class="text-sm lg:text-[17px] italic text-slate-800 dark:text-zinc-200 leading-relaxed">
                <p>&ldquo;${escapeHtml(item.quote)}&rdquo;</p>
              </blockquote>
              <figcaption class="mt-5 flex items-center gap-3.5 text-xs lg:text-sm text-slate-600 dark:text-zinc-400 leading-snug">
                ${
                  item.portrait
                    ? `<img src="${escapeHtml(item.portrait)}" alt="Portrait of ${escapeHtml(item.author)}" width="56" height="56" loading="lazy" class="scientist-photo w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover shrink-0 bg-slate-200 dark:bg-zinc-800" />`
                    : `<span aria-hidden="true" class="scientist-photo scientist-monogram w-12 h-12 lg:w-14 lg:h-14 rounded-full shrink-0 inline-flex items-center justify-center text-sm lg:text-base font-black font-display tracking-wide">${escapeHtml(item.initials)}</span>`
                }
                <span class="min-w-0">
                  <strong class="block font-bold font-display text-sm lg:text-[15px] text-slate-900 dark:text-white">${escapeHtml(item.author)}</strong>
                  <span class="block mt-0.5">${escapeHtml(item.credentials)}</span>
                  <cite class="block italic mt-0.5">${escapeHtml(item.work)}</cite>
                </span>
              </figcaption>
            </figure>
          </article>`
          ).join("")}
        </div>
        ${railDots("pillars", MYC_THREE_PILLARS.length, "lg:hidden")}
      </div>
    </section>

    <!-- 4. How families learn with us (platform + delivery modes) -->
    <section id="how-we-teach" data-about-reveal-group aria-labelledby="how-we-teach-heading" class="surface-indigo surface-full-bleed section-space-dense border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div data-about-reveal class="max-w-3xl">
            ${eyebrow("How Families Learn With Us")}
            <h2 id="how-we-teach-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
              One Platform, Four Ways to Learn
            </h2>
            <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
              Every format runs on the same curriculum, practice banks, and specialist faculty. Families simply choose the setup that fits their student’s schedule and goals.
            </p>
          </div>
          <a href="./programs/index.html" class="shrink-0 self-start lg:self-auto min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-sm font-bold text-slate-900 dark:text-white inline-flex items-center gap-2 transition-colors">
            <span>Explore All Programs</span>${ICON_ARROW}
          </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${ABOUT_FORMATS.map(
            (format, idx) => `
          <article data-about-reveal style="--reveal-delay: ${idx * 70}ms;" class="about-lift group relative rounded-3xl border border-slate-200/90 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-400/40 bg-white dark:bg-navy-900 p-6 sm:p-7 shadow-sm flex flex-col">
            <span class="w-12 h-12 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white inline-flex items-center justify-center" aria-hidden="true">
              <svg class="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${format.icon}</svg>
            </span>
            <h3 class="mt-5 text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(format.title)}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(format.text)}</p>
            ${
              format.href
                ? `<a href="${escapeHtml(format.href)}" class="mt-auto pt-5 text-sm font-bold text-brand inline-flex items-center gap-1.5 after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-indigo-500">Learn More<span class="sr-only"> about ${escapeHtml(format.title)}</span><span aria-hidden="true" class="about-nudge">&rarr;</span></a>`
                : ""
            }
          </article>`
          ).join("")}
        </div>

        <!-- Integrated EdTech Platform Infrastructure Strip -->
        <div data-about-reveal class="mt-14 sm:mt-16 pt-10 border-t border-indigo-900/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div class="lg:col-span-4">
            <h3 class="text-2xl sm:text-[1.7rem] font-black font-display text-slate-950 dark:text-white leading-tight">Inside Our Learning Platform</h3>
            <p class="mt-2 text-sm sm:text-base font-semibold text-brand">Included alongside live mentorship and courses</p>
          </div>
          <ul role="list" class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            ${PLATFORM_INFRASTRUCTURE.map(
              (layer, idx) => `
            <li class="flex items-start gap-4">
              <span aria-hidden="true" class="text-sm font-black font-display tabular-nums text-indigo-500/70 dark:text-indigo-300/70 pt-0.5 w-6 shrink-0">0${idx + 1}</span>
              <div>
                <p class="text-base font-bold font-display text-slate-900 dark:text-white">${escapeHtml(layer.title)}</p>
                <p class="mt-1 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">${escapeHtml(layer.text)}</p>
              </div>
            </li>`
            ).join("")}
          </ul>
        </div>

        <div data-about-reveal class="mt-12 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
          <p class="text-sm font-bold text-slate-900 dark:text-white shrink-0">What we teach:</p>
          <ul role="list" class="flex flex-wrap gap-2">
            ${ABOUT_SUBJECTS.map(
              subject =>
                `<li><a href="${escapeHtml(subject.href)}" class="inline-flex min-h-[36px] items-center px-3.5 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 hover:border-indigo-400 dark:hover:border-indigo-400/60 hover:text-indigo-700 dark:hover:text-indigo-300 hover:-translate-y-0.5 text-sm font-semibold text-slate-700 dark:text-zinc-200 transition">${escapeHtml(subject.label)}</a></li>`
            ).join("")}
          </ul>
        </div>
      </div>
    </section>

    <!-- 5. The people -->
    <section id="faculty-credentials" data-about-reveal-group aria-labelledby="faculty-heading" class="surface-mist surface-full-bleed section-space-dense border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div data-about-reveal class="max-w-3xl">
            ${eyebrow("Our Mentors")}
            <h2 id="faculty-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
              Guided by Award-Winning Educators, Researchers &amp; Doctors
            </h2>
            <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
              Great software never replaces a great teacher. Our mentors help write our curriculum and practice sets, and each one teaches exclusively within their primary subject area.
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5 shrink-0">
            <a href="./mentors.html" class="min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-sm font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5 transition-colors">
              <span>Meet All Mentors</span><span aria-hidden="true">&rarr;</span>
            </a>
            <a href="./careers.html" class="min-h-[44px] px-5 py-2.5 rounded-full bg-indigo-500/10 hover:bg-indigo-500/15 text-sm font-bold text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5 transition-colors">
              <span>Become a Mentor</span><span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        <div data-about-rail="mentors" role="region" aria-label="Our lead mentors" tabindex="0" class="about-rail flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 pb-3 md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-0 md:overflow-visible md:mx-0 md:px-0 md:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
          ${ABOUT_FACULTY_LEADERS.map(
            (leader, idx) => `
          <article data-about-reveal style="--reveal-delay: ${idx * 70}ms;" class="about-lift about-zoom shrink-0 w-[82%] sm:w-[58%] md:w-auto snap-start rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 overflow-hidden shadow-sm flex flex-col md:grid md:grid-rows-subgrid md:row-span-4 md:gap-0">
            <div class="overflow-hidden"><img src="${escapeHtml(leader.portrait)}" srcset="${escapeHtml(leader.portraitSrcset)}" sizes="(min-width: 1280px) 397px, (min-width: 768px) 31vw, (min-width: 640px) 58vw, 82vw" alt="${escapeHtml(leader.alt)}" width="${leader.portraitSize[0]}" height="${leader.portraitSize[1]}" loading="lazy" class="w-full aspect-[4/5] object-cover object-center bg-slate-100 dark:bg-zinc-800 block" /></div>
            <div class="px-6 sm:px-7 pt-6">
              <h3 class="text-xl sm:text-[1.35rem] font-black font-display text-slate-950 dark:text-white">${escapeHtml(leader.name)}</h3>
              <p class="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-brand font-display">${escapeHtml(leader.role)}</p>
            </div>
            <p class="px-6 sm:px-7 pt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(leader.bio)}</p>
            <ul role="list" class="mx-6 sm:mx-7 mt-5 mb-6 sm:mb-7 pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-1.5 md:self-start">
                ${leader.credentials
                  .map(
                    cred => `
                <li class="flex items-start gap-2 text-sm font-semibold text-slate-800 dark:text-zinc-200">
                  <svg aria-hidden="true" class="w-3.5 h-3.5 mt-1 text-amber-500 shrink-0" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  <span>${escapeHtml(cred)}</span>
                </li>`
                  )
                  .join("")}
              </ul>
          </article>`
          ).join("")}
        </div>
        ${railDots("mentors", ABOUT_FACULTY_LEADERS.length, "md:hidden")}

        <div data-about-reveal class="mt-16 sm:mt-20">
          <div class="flex flex-col items-start gap-3 mb-9">
            <h3 class="text-2xl sm:text-[1.7rem] font-black font-display text-slate-950 dark:text-white leading-tight">How We Choose Our Mentors</h3>
            <p class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-sm font-bold text-indigo-700 dark:text-indigo-300">Fewer than 3% of applicants join our team</p>
          </div>
          <ol class="select-steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
            ${MENTOR_SELECTION_STEPS.map(
              (step, idx) => `
            <li class="relative flex items-start gap-3 lg:flex-col lg:gap-4">
              <span class="relative z-10 w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white text-xs font-black font-display inline-flex items-center justify-center shrink-0">${idx + 1}</span>
              <div>
                <p class="text-[15px] font-bold font-display text-slate-900 dark:text-white leading-snug">${escapeHtml(step.title)}</p>
                <p class="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">${escapeHtml(step.text)}</p>
              </div>
            </li>`
            ).join("")}
          </ol>
        </div>
      </div>
    </section>

    <!-- 6. Proof: families in their own words -->
    <section id="community-proof" aria-labelledby="proof-heading" class="bg-navy-950 text-white section-space-dense relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div data-about-reveal class="max-w-3xl">
            ${eyebrow("Reviews", "onDark")}
            <h2 id="proof-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-white">
              What Students and Parents Say
            </h2>
            <p class="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Families on Google, Trustpilot, and Facebook highlight both our mentors and the unit videos, practice sets, and between-class chat that support students all week.
            </p>
          </div>
          <a href="./results.html" class="shrink-0 self-start lg:self-auto min-h-[44px] px-5 py-2.5 rounded-full bg-white text-slate-950 hover:bg-indigo-100 text-sm font-black font-display inline-flex items-center justify-center gap-2 transition-colors">
            <span>See Student Results</span>${ICON_ARROW}
          </a>
        </div>

        <div data-about-rail="reviews" role="region" aria-label="Family reviews" tabindex="0" class="about-rail flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 pb-3 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300">
          ${ABOUT_PROOF_VOICES.map(
            (voice, idx) => {
              const featured = idx === 0;
              return `
          <figure data-about-reveal style="--reveal-delay: ${idx * 90}ms;" class="relative overflow-hidden shrink-0 w-[86%] sm:w-[60%] lg:w-auto snap-start rounded-3xl border ${featured ? "lg:col-span-7 lg:row-span-2 border-white/15 bg-navy-900 lg:p-10" : "lg:col-span-5 border-white/10 hover:border-indigo-400/35 bg-[#0b1222]"} p-6 sm:p-7 flex flex-col transition-colors duration-300">
            <div class="relative flex items-center justify-between gap-2">
              ${STARS}
              <span class="px-2.5 py-0.5 rounded-full ${featured ? "bg-emerald-400/15 text-emerald-200" : "bg-indigo-500/20 text-indigo-200"} text-[11px] font-bold font-display">${escapeHtml(voice.badge)}</span>
            </div>
            <blockquote class="relative mt-5 mb-6 ${featured ? "text-[15px] lg:text-[1.5rem] lg:leading-[1.55] lg:font-display lg:font-medium lg:my-auto lg:py-8 text-white" : "text-[15px] text-zinc-200"} leading-relaxed">
              <p>&ldquo;${escapeHtml(voice.quote)}&rdquo;</p>
            </blockquote>
            <figcaption class="relative mt-auto pt-6 flex items-center gap-3 border-t border-white/[0.07]">
              ${
                voice.avatar
                  ? `<span class="w-10 h-10 rounded-full overflow-hidden bg-zinc-800 ring-2 ring-indigo-400/40 shrink-0"><img src="${escapeHtml(voice.avatar)}" alt="" width="40" height="40" loading="lazy" class="w-full h-full ${escapeHtml(voice.avatarClass || "object-cover")}" /></span>`
                  : `<span aria-hidden="true" class="w-10 h-10 rounded-full bg-indigo-500/25 border border-indigo-400/35 text-indigo-200 text-xs font-black font-display inline-flex items-center justify-center shrink-0">${escapeHtml(voice.initials)}</span>`
              }
              <span class="min-w-0">
                <span class="block font-bold font-display text-sm text-white">${escapeHtml(voice.name)}</span>
                <span class="block text-xs text-zinc-400">${escapeHtml(voice.role)} • ${escapeHtml(voice.source)}</span>
              </span>
            </figcaption>
          </figure>`;
            }
          ).join("")}
        </div>
        ${railDots("reviews", ABOUT_PROOF_VOICES.length, "lg:hidden", "dark")}

        <div class="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-bold">
          <span class="w-full sm:w-auto text-center text-zinc-400 font-semibold">Read all reviews on</span>
          <a href="https://share.google/cBL2KtR6B1Tf5YcvD" target="_blank" rel="noopener noreferrer" class="min-h-[40px] inline-flex items-center px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 transition-colors">Google <span aria-hidden="true">&nbsp;&#8599;</span><span class="sr-only"> (opens in a new tab)</span></a>
          <a href="https://ca.trustpilot.com/review/masteryourcourses.com" target="_blank" rel="noopener noreferrer" class="min-h-[40px] inline-flex items-center px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 transition-colors">Trustpilot <span aria-hidden="true">&nbsp;&#8599;</span><span class="sr-only"> (opens in a new tab)</span></a>
          <a href="https://www.facebook.com/Masteryourcourseswithmas/" target="_blank" rel="noopener noreferrer" class="min-h-[40px] inline-flex items-center px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 transition-colors">Facebook <span aria-hidden="true">&nbsp;&#8599;</span><span class="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </section>

    <!-- 7. Where we're headed + Calgary + FAQ + CTA -->
    <section id="our-goals" data-about-reveal-group aria-labelledby="goals-heading" class="surface-hero surface-full-bleed section-space-major">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-7">
            ${eyebrow("Looking Ahead", "emerald")}
            <h2 id="goals-heading" class="mt-5 text-[2rem] sm:text-4xl lg:text-[2.85rem] font-black font-display leading-[1.14] text-slate-950 dark:text-white">
              Where We’re Headed
            </h2>
            <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
              Three priorities guide our product and academic team as we grow.
            </p>
            <div data-goal-track class="relative mt-8">
            <span aria-hidden="true" data-goal-line class="hidden absolute left-[17px] w-0.5 rounded-full bg-slate-200 dark:bg-white/10"></span>
            <span aria-hidden="true" data-goal-fill class="hidden absolute left-[17px] w-0.5 rounded-full bg-gradient-to-b from-indigo-500 via-emerald-500 to-violet-500"></span>
            <ol class="relative space-y-8">
              <li data-about-reveal class="flex gap-4">
                <span data-goal-dot style="--dot: #4f46e5;" class="goal-dot relative z-10 w-9 h-9 rounded-full bg-indigo-50 dark:bg-[#161d3d] text-indigo-700 dark:text-indigo-300 text-sm font-black font-display inline-flex items-center justify-center shrink-0">1</span>
                <div>
                  <h3 class="text-lg font-black font-display text-slate-950 dark:text-white">Self-Paced Courseware &amp; Study Books for Every Exam</h3>
                  <p class="mt-1 text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">Growing our on-demand unit video libraries, worked-example banks, and digital and print study books across AP, Digital SAT/ACT, Math and Science Olympiads, IB, and MCAT/DAT so every live program is backed by complete self-paced materials.</p>
                </div>
              </li>
              <li data-about-reveal style="--reveal-delay: 70ms;" class="flex gap-4">
                <span data-goal-dot style="--dot: #059669;" class="goal-dot relative z-10 w-9 h-9 rounded-full bg-emerald-50 dark:bg-[#0d2a26] text-emerald-700 dark:text-emerald-300 text-sm font-black font-display inline-flex items-center justify-center shrink-0">2</span>
                <div>
                  <h3 class="text-lg font-black font-display text-slate-950 dark:text-white">Free Tools for Every Family</h3>
                  <p class="mt-1 text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">Publishing free readiness checks, AP and GPA calculators, past FRQ guides, and study planners for students and parents. <a href="./resources/index.html" class="font-semibold text-brand hover:underline">Visit the Free Learning Hub</a></p>
                </div>
              </li>
              <li data-about-reveal style="--reveal-delay: 140ms;" class="flex gap-4">
                <span data-goal-dot style="--dot: #7c3aed;" class="goal-dot relative z-10 w-9 h-9 rounded-full bg-violet-50 dark:bg-[#24163d] text-violet-700 dark:text-violet-300 text-sm font-black font-display inline-flex items-center justify-center shrink-0">3</span>
                <div>
                  <h3 class="text-lg font-black font-display text-slate-950 dark:text-white">Ready for University STEM &amp; Medicine</h3>
                  <p class="mt-1 text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">Preparing students not just for 5s and A+ grades, but for the independent problem-solving required in university engineering, computer science, medicine, and research.</p>
                </div>
              </li>
            </ol>
          </div>
          </div>

          <!-- Calgary home base -->
          <article data-about-reveal style="--reveal-delay: 120ms;" class="about-zoom lg:col-span-5 lg:mt-2 rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 overflow-hidden shadow-[0_24px_48px_-28px_rgb(15_23_42/0.22)]">
            <div class="overflow-hidden"><img src="${ABOUT_PHOTOS.office.src}" alt="View over downtown Calgary from the Master Your Courses office at Canada Trust Centre" width="${ABOUT_PHOTOS.office.width}" height="${ABOUT_PHOTOS.office.height}" loading="lazy" class="w-full aspect-[16/10] object-cover bg-slate-200 dark:bg-zinc-800 block" /></div>
            <div class="p-6 sm:p-7">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-brand font-display">Our Headquarters</p>
              <h3 class="mt-1 text-xl font-black font-display text-slate-950 dark:text-white">Calgary, Alberta</h3>
              <address class="mt-2 not-italic text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                ${escapeHtml(CONTACT_DETAILS.unitDetail)}, ${escapeHtml(CONTACT_DETAILS.buildingName)}<br />
                ${escapeHtml(CONTACT_DETAILS.streetNumberAndName)}<br />
                ${escapeHtml(CONTACT_DETAILS.city)}, ${escapeHtml(CONTACT_DETAILS.region)} ${escapeHtml(CONTACT_DETAILS.postalCode)}
              </address>
              <p class="mt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Based in downtown Calgary, our academic and product team supports students online across the United States, Canada, and internationally.</p>
              <a href="./contact.html" class="mt-4 text-sm font-bold text-brand hover:underline inline-flex items-center gap-1.5">Contact Our Team <span aria-hidden="true">&rarr;</span></a>
            </div>
          </article>
        </div>

        <div id="about-faq" data-about-reveal class="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <h2 id="about-faq-heading" class="lg:col-span-4 text-[1.75rem] sm:text-[2.1rem] font-black font-display leading-tight text-slate-950 dark:text-white">
            Common Questions
          </h2>
          <div class="lg:col-span-8 border-t border-slate-300/70 dark:border-white/10">
            ${ABOUT_FAQS.map(
              (faq, idx) => `
            <details${idx === 0 ? " open" : ""} class="about-faq-item group border-b border-slate-300/70 dark:border-white/10 py-5 sm:py-6">
              <summary class="cursor-pointer font-bold font-display text-base sm:text-lg text-slate-950 dark:text-white hover:text-indigo-700 dark:hover:text-indigo-300 group-open:text-indigo-700 dark:group-open:text-indigo-300 transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg">
                <span>${escapeHtml(faq.question)}</span>
                <span aria-hidden="true" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 group-open:bg-indigo-600 group-open:text-white text-slate-500 dark:text-zinc-400 inline-flex items-center justify-center shrink-0 transition-colors"><svg aria-hidden="true" class="about-faq-chevron w-4 h-4 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
              </summary>
              <p class="mt-3 pr-12 text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(faq.answer)}</p>
            </details>`
            ).join("")}
          </div>
        </div>

        <div data-about-reveal class="mt-16 sm:mt-20 rounded-[2rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-14 text-center relative overflow-hidden shadow-[0_30px_60px_-30px_rgb(15_23_42/0.5)]">
          <div class="relative z-10 max-w-2xl mx-auto">
            <h2 class="text-[1.75rem] sm:text-[2.35rem] font-black font-display leading-[1.1] text-white">Let’s Find the Right Plan for Your Student</h2>
            <p class="mt-3 text-base text-zinc-300 leading-relaxed">Tell our academic team about your student’s courses and goals, and we’ll recommend the right mentor and format.</p>
            <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button type="button" data-open-consultation class="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white text-base font-black font-display inline-flex items-center justify-center gap-2 transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300">
                <span>Book a Consultation</span>${ICON_ARROW}
              </button>
              <a href="./contact.html" class="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 text-base font-bold inline-flex items-center justify-center gap-2 transition-colors">
                <span>Contact Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {
      document.querySelectorAll("[data-open-consultation]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof window.openConsultationModal === "function") window.openConsultationModal();
        });
      });


      // Scroll storytelling: guided founder story, pillar deck, goals line, swipe rails
      const motionOK = !!window.matchMedia?.("(prefers-reduced-motion: no-preference)")?.matches;
      const desktop = window.matchMedia?.("(min-width: 1024px)");
      const clamp01 = v => Math.min(1, Math.max(0, v));

      const storyCol = document.querySelector("[data-story-col]");
      const timeline = document.querySelector("[data-story-timeline]");
      const tlSteps = timeline ? [...timeline.querySelectorAll("[data-tl-step]")] : [];
      const tlThresholds = [0, 0.34, 0.67, 0.96];

      const pillarCards = [...document.querySelectorAll("[data-pillar-card]")];

      const goalWrap = document.querySelector("[data-goal-track]");
      const goalDots = goalWrap ? [...goalWrap.querySelectorAll("[data-goal-dot]")] : [];
      const goalLine = goalWrap?.querySelector("[data-goal-line]");
      const goalFill = goalWrap?.querySelector("[data-goal-fill]");

      const update = () => {
        const vh = window.innerHeight;
        const isDesktop = !!desktop?.matches;

        if (timeline) {
          const tracking = motionOK && isDesktop && !!storyCol;
          let progress = 1;
          if (tracking) {
            const r = storyCol.getBoundingClientRect();
            progress = clamp01((vh * 0.6 - r.top) / Math.max(1, r.height - vh * 0.15));
          }
          timeline.classList.toggle("is-tracking", tracking);
          timeline.style.setProperty("--story-progress", progress.toFixed(3));
          tlSteps.forEach((step, i) => step.classList.toggle("is-lit", !tracking || progress >= tlThresholds[i]));
        }

        pillarCards.forEach((card, i) => {
          let p = 0;
          const next = pillarCards[i + 1];
          if (motionOK && isDesktop && next) {
            const a = card.getBoundingClientRect();
            const b = next.getBoundingClientRect();
            p = clamp01((a.bottom - b.top) / Math.max(1, a.height));
          }
          card.style.setProperty("--stack-scale", (1 - 0.05 * p).toFixed(4));
          card.style.setProperty("--stack-dim", (0.55 * p).toFixed(3));
        });

        if (goalWrap && goalDots.length > 1 && goalLine && goalFill) {
          const w = goalWrap.getBoundingClientRect();
          const centers = goalDots.map(d => {
            const r = d.getBoundingClientRect();
            return r.top + r.height / 2 - w.top;
          });
          const top = centers[0];
          const total = centers[centers.length - 1] - top;
          goalLine.style.top = goalFill.style.top = top + "px";
          goalLine.style.height = total + "px";
          goalLine.classList.remove("hidden");
          goalFill.classList.remove("hidden");
          const filled = motionOK ? clamp01((vh * 0.62 - (w.top + top)) / Math.max(1, total)) * total : total;
          goalFill.style.height = filled + "px";
          goalDots.forEach((d, i) => d.classList.toggle("is-lit", centers[i] - top <= filled + 1));
        }
      };

      let ticking = false;
      const requestUpdate = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { ticking = false; update(); });
      };
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
      desktop?.addEventListener?.("change", requestUpdate);
      update();

      // Swipe rails: keep the dot indicator in sync with the card in view
      document.querySelectorAll("[data-about-rail]").forEach(rail => {
        const dots = [...document.querySelectorAll('[data-rail-dots="' + rail.dataset.aboutRail + '"] > span')];
        const items = [...rail.children];
        if (!dots.length) return;
        let railTicking = false;
        const sync = () => {
          railTicking = false;
          const railLeft = rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).paddingLeft || "0");
          let active = 0;
          if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4) {
            active = items.length - 1;
          } else {
            let bestDist = Infinity;
            items.forEach((item, i) => {
              const d = Math.abs(item.getBoundingClientRect().left - railLeft);
              if (d < bestDist) { bestDist = d; active = i; }
            });
          }
          dots.forEach((dot, i) => dot.toggleAttribute("data-active", i === active));
        };
        rail.addEventListener("scroll", () => {
          if (railTicking) return;
          railTicking = true;
          requestAnimationFrame(sync);
        }, { passive: true });
      });

      if (motionOK && "IntersectionObserver" in window) {
        try {
          // Reveal each element as it enters (not the whole section at once)
          const observer = new IntersectionObserver(
            entries => {
              entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const rail = entry.target.closest("[data-about-rail]");
                const group = rail && rail.scrollWidth > rail.clientWidth + 2
                  ? [...rail.querySelectorAll("[data-about-reveal]")]
                  : [entry.target];
                group.forEach(el => { el.classList.add("is-revealed"); observer.unobserve(el); });
              });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
          );
          document.documentElement.classList.add("about-reveal-ready");
          document.querySelectorAll("[data-about-reveal]").forEach(el => {
            // Anything already above the fold shows immediately
            if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-revealed");
            else observer.observe(el);
          });

          // Hero stats count up once, when the strip is in view
          const counters = [...document.querySelectorAll("[data-count]")];
          const runCount = el => {
            const target = Number(el.dataset.count) || 0;
            const suffix = el.dataset.countSuffix || "";
            const fmt = n => n.toLocaleString("en-US") + suffix;
            const start = performance.now();
            const dur = 1400;
            const step = now => {
              const t = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - t, 4);
              el.textContent = fmt(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(step);
            };
            el.textContent = fmt(0);
            requestAnimationFrame(step);
          };
          const countObserver = new IntersectionObserver(
            entries => {
              entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                countObserver.unobserve(entry.target);
                setTimeout(() => runCount(entry.target), 450);
              });
            },
            { threshold: 0.6 }
          );
          counters.forEach(el => countObserver.observe(el));
        } catch (_) {
          document.documentElement.classList.remove("about-reveal-ready");
        }
      }
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title,
    description,
    canonicalPath: "about.html",
    noindex: false,
    jsonLd,
    extraHeadCss,
    bodyHtml,
    extraBodyScripts
  });
}
