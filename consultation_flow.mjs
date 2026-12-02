/*
 * "Book a Call With Our Team": one booking flow for the whole site.
 *
 * - Opened by any "Book a Consultation" button (window.openConsultationModal) or by a button with
 *   data-open-consultation (optional data-course="ap-chemistry" and data-format="1-on-1 Mentorship").
 * - A page can preset its course with renderSharedShell({ consult: { course, format } }), so on a
 *   course page the course is already chosen (visitors can still change it).
 * - One question per step. Questions adapt to the track (AP, SAT/ACT, competitions, tutoring,
 *   research and admissions). The budget step shows "1-on-1 plans start at $1,490" for AP courses only.
 * - Students must bring a parent: the first step also takes the parent’s name, email and phone,
 *   and the call invite goes to both.
 * - The last step is a month calendar with open days, times for the chosen day and a time zone menu.
 *
 * Front-end prototype. The developer connects the lines marked "DEV:" in the script:
 *   saving the lead after each step, the real calendar (Calendly / Cal.com / HubSpot), and emails.
 */
import { ALL_COURSES, ONE_ON_ONE_SERVICES, COURSE_TRACKS, FULL_COURSES, coursePagePhase } from "./courses.mjs";
import { publicPath } from "./clean_urls.mjs";

const AP_ONE_ON_ONE_FROM = "$1,490";

/** Courses offered in the booking flow: everything in Phase 1, grouped by track. */
function consultCatalog() {
  const items = [
    ...ALL_COURSES.map(c => ({ key: c.key, name: c.name, track: c.track, path: c.path, oneOnOneOnly: false })),
    ...ONE_ON_ONE_SERVICES.map(s => ({ key: s.key, name: s.name, track: s.track, path: s.path, oneOnOneOnly: true }))
  ].filter(c => coursePagePhase(c.path) === 1);
  const tracks = Object.entries(COURSE_TRACKS)
    .filter(([, t]) => (t.phase || 1) === 1)
    .map(([id, t]) => ({ id, label: TRACK_LABELS[id] || t.label, courses: items.filter(c => c.track === id).map(c => c.key) }))
    .filter(t => t.courses.length);
  const courses = Object.fromEntries(items.map(c => [c.key, {
    name: c.name,
    track: c.track,
    oneOnOneOnly: c.oneOnOneOnly,
    trial: FULL_COURSES.has(c.key) && c.key === "ap-biology" ? `${publicPath("programs/ap-biology-practice-course.html")}#course-pricing` : ""
  }]));
  return { tracks, courses };
}

const TRACK_LABELS = {
  ap: "AP Courses",
  "sat-act": "Digital SAT, PSAT & ACT",
  competition: "Math & Science Competitions",
  tutoring: "Course & IB Tutoring",
  "research-admissions": "Research & Admissions"
};

/* Questions per track. "{course}" is replaced with the course name. */
const QUESTIONS = {
  ap: {
    level: ["How is your student doing in {course} right now?", ["A (90% or higher)", "B (80–89%)", "C (70–79%)", "Below 70%", "Not taking it yet"]],
    goal: ["What’s the main thing you want help with?", ["Raise the class grade to an A", "Earn a 5 on the AP exam", "A strong class grade and a 4 or 5 on the exam", "Not sure yet, I’d like your recommendation"]],
    blockers: ["What’s getting in the way right now?", ["FRQs (explaining clearly, using evidence)", "Multiple choice (reasoning through scenarios)", "Keeping up with the workload", "Remembering details and applying them", "Test-taking (timing, nerves, careless mistakes)", "Motivation and accountability", "Something else"]]
  },
  "sat-act": {
    level: ["Has your student taken {course} or a full practice test yet?", ["Not yet", "Yes, and they need a big jump", "Yes, and they’re close to their target"]],
    goal: ["What’s the main goal?", ["Reach a target score for college applications", "Earn merit scholarships or National Merit recognition", "Improve on a previous score", "Not sure yet, I’d like your recommendation"]],
    blockers: ["What’s getting in the way right now?", ["Reading and Writing", "Math", "Timing and pacing", "Test anxiety or careless mistakes", "Making a study plan and sticking to it", "Something else"]]
  },
  competition: {
    level: ["Where is your student with {course} right now?", ["New to this contest", "Has taken it and wants a higher score", "Has qualified for the next round before", "Not sure"]],
    goal: ["What’s the main goal?", ["Qualify for the next round", "Earn a top award or medal", "Build stronger problem-solving skills", "Not sure yet, I’d like your recommendation"]],
    blockers: ["What’s getting in the way right now?", ["Solving the hardest problems", "Writing clear proofs or solutions", "Speed under time pressure", "Finding the right practice", "Motivation and accountability", "Something else"]]
  },
  tutoring: {
    level: ["How is your student doing in the class right now?", ["A (90% or higher)", "B (80–89%)", "C (70–79%)", "Below 70%", "Hasn’t started the class yet"]],
    goal: ["What’s the main thing you want help with?", ["Raise the class grade", "Prepare for upcoming tests and finals", "Stay ahead of the material", "Not sure yet, I’d like your recommendation"]],
    blockers: ["What’s getting in the way right now?", ["Understanding new concepts", "Homework", "Tests and exams", "Organization and workload", "Motivation and accountability", "Something else"]]
  },
  "research-admissions": {
    goal: ["What’s the main goal?", ["Start an independent research project", "Prepare for a science fair (ISEF, Regeneron STS)", "Apply to selective summer programs", "College applications and essays", "Not sure yet, I’d like your recommendation"]],
    blockers: ["What’s the hardest part right now?", ["Choosing a topic or direction", "Finding the right mentor", "Writing (papers or essays)", "Planning and deadlines", "Something else"]]
  }
};

/* Sample availability (DEV: replace with the booking tool). Times are in the team's time zone. */
const TEAM_TIME_ZONE = "America/Edmonton";
const TEAM_SLOT_TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];
const TIME_ZONES = [
  ["America/Vancouver", "Pacific Time"],
  ["America/Edmonton", "Mountain Time"],
  ["America/Phoenix", "Arizona Time"],
  ["America/Chicago", "Central Time"],
  ["America/Toronto", "Eastern Time"],
  ["America/Halifax", "Atlantic Time"],
  ["America/St_Johns", "Newfoundland Time"],
  ["America/Anchorage", "Alaska Time"],
  ["Pacific/Honolulu", "Hawaii Time"]
];

const FLOW_CONFIG = {
  apFrom: AP_ONE_ON_ONE_FROM,
  callMinutes: 30,
  questions: QUESTIONS,
  grades: ["Grades 6–8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "University"],
  starts: ["Right away", "Within 2 weeks", "Within a month", "Just exploring for now"],
  formats: [
    ["1-on-1 Mentorship", "A private mentor and a plan built around your student"],
    ["Live Group Cohort", "Live weekly classes with other motivated students"],
    ["On-Demand Course", "Video lessons and practice your student can use anytime"],
    ["Help me choose", "We’ll recommend the best fit on the call"]
  ],
  budget: ["Ready to move forward if it’s a good fit", "Interested, but I need to think about timing or budget", "Not in a position right now"],
  decision: ["I make the decision and I’ll join", "All decision-makers will join", "I’ll book now and invite the other decision-maker"],
  teamTimeZone: TEAM_TIME_ZONE,
  teamSlotTimes: TEAM_SLOT_TIMES,
  timeZones: TIME_ZONES
};

const ICON = {
  check: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  close: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

const CSS = `
    /* Same look as the site's other windows (free-trial and cohort enrollment): white panel, brand indigo, pill buttons. */
    #consultation-modal {
      --cf-ink: rgb(2 6 23); --cf-body: rgb(71 85 105); --cf-muted: rgb(100 116 139); --cf-line: rgb(226 232 240 / 0.9);
      --cf-choice: rgb(248 250 252); --cf-choice-line: rgb(203 213 225 / 0.9); --cf-field: #ffffff; --cf-field-line: rgb(203 213 225); --cf-bg: #ffffff;
      padding: 0; border: 1px solid rgb(203 213 225 / 0.9); border-radius: 1.75rem; overflow: hidden;
      background: var(--cf-bg); color: rgb(15 23 42);
      width: min(94vw, 42rem); max-height: min(92dvh, 54rem);
      box-shadow: 0 32px 90px rgb(15 23 42 / 0.35);
    }
    .dark #consultation-modal {
      --cf-ink: #ffffff; --cf-body: rgb(212 212 216); --cf-muted: rgb(161 161 170); --cf-line: rgb(255 255 255 / 0.1);
      --cf-choice: #060b17; --cf-choice-line: rgb(255 255 255 / 0.12); --cf-field: #060b17; --cf-field-line: rgb(255 255 255 / 0.15); --cf-bg: #0b1222;
      border-color: rgb(255 255 255 / 0.14); color: #f8fafc; box-shadow: 0 32px 90px rgb(0 0 0 / 0.75);
    }
    #consultation-modal[open] { display: flex; flex-direction: column; }
    #consultation-modal [hidden] { display: none !important; }

    /* Header */
    .cf-head {
      position: relative; flex: none; padding: 1.5rem 4.75rem 1.25rem 1.75rem; color: #fff;
      background: rgb(var(--color-brand));
    }
    .dark .cf-head { background: rgb(var(--color-brand) / 0.16); border-bottom: 1px solid rgb(var(--color-brand) / 0.28); }
    .cf-eyebrow { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: rgb(224 231 255); }
    .cf-title { margin-top: 0.3rem; font-size: 1.6rem; font-weight: 900; letter-spacing: -0.02em; line-height: 1.15; color: #fff; }
    .cf-course { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 0.6rem; margin-top: 0.4rem; font-size: 0.9rem; color: rgb(255 255 255 / 0.8); }
    .cf-change::after { content: ""; position: absolute; inset: -0.65rem -0.5rem; }
    .cf-course strong { color: #fff; font-weight: 700; }
    .cf-change { position: relative; background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: #fff; text-decoration: underline; text-decoration-color: rgb(255 255 255 / 0.5); text-underline-offset: 3px; cursor: pointer; }
    @media (hover: hover) { .cf-change:hover { text-decoration-color: #fff; } }
    .cf-progress { margin-top: 1.1rem; display: flex; align-items: center; gap: 0.85rem; }
    .cf-bar { flex: 1; height: 6px; border-radius: 999px; background: rgb(255 255 255 / 0.22); overflow: hidden; }
    .cf-bar > span { display: block; height: 100%; border-radius: inherit; background: #fff; transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1); }
    .cf-count { order: 2; min-width: 4.75rem; text-align: right; font-size: 0.75rem; font-weight: 700; color: rgb(255 255 255 / 0.85); white-space: nowrap; font-variant-numeric: tabular-nums; }
    .cf-close {
      position: absolute; top: 1.25rem; right: 1.25rem; width: 2.75rem; height: 2.75rem; border-radius: 999px;
      border: 1px solid rgb(255 255 255 / 0.3); background: rgb(255 255 255 / 0.08); color: #fff; display: grid; place-items: center; cursor: pointer; transition: background-color 150ms ease;
    }
    @media (hover: hover) { .cf-close:hover { background: rgb(255 255 255 / 0.18); } }
    .cf-close:focus-visible, .cf-change:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

    /* Body */
    .cf-body { flex: 1 1 auto; min-height: min(16rem, 45dvh); overflow-y: auto; padding: 1.75rem 1.75rem 0; display: flex; flex-direction: column; }
    .cf-step, .cf-step > form { flex: 1 0 auto; display: flex; flex-direction: column; }
    .cf-spacer { flex: 1 0 1.75rem; }
    .cf-step.is-new { animation: cf-in 240ms cubic-bezier(0.22, 1, 0.36, 1); }
    @keyframes cf-in { from { opacity: 0; transform: translateY(6px); } }
    @media (prefers-reduced-motion: reduce) { .cf-step.is-new { animation: none; } .cf-bar > span { transition: none; } }
    .cf-q { font-size: 1.15rem; font-weight: 800; line-height: 1.35; color: var(--cf-ink); outline: none; }
    .cf-hint { margin-top: 0.25rem; font-size: 0.875rem; color: var(--cf-muted); }
    .cf-note { font-size: 0.95rem; line-height: 1.6; color: var(--cf-body); }
    .cf-note strong { color: var(--cf-ink); }
    .cf-callout { margin-bottom: 1.1rem; padding: 0.85rem 1rem; border-radius: 1rem; border: 1px solid var(--cf-line); background: var(--cf-choice); font-size: 0.9rem; line-height: 1.55; color: var(--cf-body); }
    .cf-callout strong { color: var(--cf-ink); font-weight: 700; }

    /* Answer choices: same as the plan picker in the free-trial window */
    .cf-options { margin-top: 1rem; display: grid; gap: 0.6rem; }
    .cf-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .cf-opt {
      display: flex; align-items: center; justify-content: space-between; gap: 0.85rem; width: 100%;
      min-height: 3.25rem; padding: 0.75rem 1rem; border-radius: 0.75rem; text-align: left; cursor: pointer;
      border: 2px solid var(--cf-choice-line); background: var(--cf-choice); color: var(--cf-ink);
      font: inherit; font-size: 0.95rem; font-weight: 700; transition: border-color 150ms ease, background-color 150ms ease;
    }
    @media (hover: hover) { .cf-opt:hover { border-color: rgb(var(--color-brand) / 0.5); } }
    .cf-opt small { display: block; margin-top: 0.15rem; font-size: 0.82rem; font-weight: 500; color: var(--cf-muted); }
    .cf-opt[aria-pressed="true"], .cf-opt:has(input:checked) { border-color: rgb(var(--color-brand)); background: rgb(var(--color-brand) / 0.08); }
    .cf-opt:focus-visible, .cf-opt:has(input:focus-visible) { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .cf-tick { flex: none; width: 1.25rem; height: 1.25rem; border-radius: 999px; border: 2px solid rgb(203 213 225); display: grid; place-items: center; color: transparent; }
    .dark .cf-tick { border-color: rgb(255 255 255 / 0.2); }
    .cf-tick svg { width: 0.7rem; height: 0.7rem; }
    .cf-opt[aria-pressed="true"] .cf-tick { background: rgb(var(--color-brand)); border-color: rgb(var(--color-brand)); color: #fff; }
    .dark .cf-opt[aria-pressed="true"] .cf-tick { color: #060b17; }
    .cf-opt input[type="checkbox"] { flex: none; order: 2; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: rgb(var(--color-brand)); cursor: pointer; }

    /* Contact fields: same as the free-trial form */
    .cf-fields { margin-top: 1rem; display: grid; gap: 0.9rem; }
    .cf-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem; }
    .cf-label { display: block; margin-bottom: 0.25rem; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: rgb(51 65 85); }
    .dark .cf-label { color: rgb(212 212 216); }
    .cf-label i { font-style: normal; color: rgb(var(--color-danger)); margin-left: 0.15rem; }
    .cf-label em { font-style: normal; font-weight: 600; text-transform: none; letter-spacing: 0; color: var(--cf-muted); }
    .cf-field {
      display: block; width: 100%; box-sizing: border-box; min-block-size: 3rem; padding: 0 1rem; border-radius: 0.75rem;
      border: 1px solid var(--cf-field-line); background: var(--cf-field); color: inherit; font: inherit; font-size: max(1rem, 1em);
    }
    @media (pointer: coarse) { .cf-field { min-block-size: 3.25rem; } }
    .cf-field::placeholder { color: rgb(148 163 184); }
    .cf-field:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .cf-field[aria-invalid="true"] { border-color: rgb(var(--color-danger)); }
    .cf-seg { margin-top: 1rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
    .cf-seg button {
      min-height: 2.75rem; border-radius: 0.75rem; border: 2px solid var(--cf-choice-line); background: var(--cf-choice);
      font: inherit; font-size: 0.9rem; font-weight: 700; color: var(--cf-ink); cursor: pointer; transition: border-color 150ms ease, background-color 150ms ease;
    }
    .cf-seg button[aria-pressed="true"] { border-color: rgb(var(--color-brand)); background: rgb(var(--color-brand) / 0.08); }
    .cf-seg button:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .cf-group { margin-top: 1.25rem; padding: 1rem; border-radius: 1rem; border: 1px solid var(--cf-line); background: var(--cf-choice); }
    .cf-group-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-ink); }
    .cf-group .cf-field { background: var(--cf-field); }
    .cf-privacy { margin-top: 1rem; display: flex; gap: 0.4rem; align-items: center; font-size: 0.75rem; color: var(--cf-muted); }
    .cf-privacy svg { flex: none; }
    .cf-error { margin-top: 0.85rem; font-size: 0.8rem; font-weight: 700; color: rgb(var(--color-danger)); }

    /* Footer and buttons: pill buttons in brand indigo, as across the site */
    .cf-foot {
      position: sticky; bottom: 0; z-index: 2; display: flex; align-items: center; gap: 1rem;
      margin: 0 -1.75rem; padding: 1rem 1.75rem 1.25rem; background: var(--cf-bg); border-top: 1px solid var(--cf-line);
    }
    .cf-back { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.75rem; padding: 0.6rem 0.25rem; background: none; border: 0; font: inherit; font-size: 0.9rem; font-weight: 700; color: var(--cf-muted); cursor: pointer; }
    @media (hover: hover) { .cf-back:hover { color: var(--cf-ink); } }
    .cf-primary {
      flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 3.125rem; padding: 0 1.5rem;
      border: 0; border-radius: 999px; background: rgb(var(--color-brand)); color: #fff; font-size: 1rem; font-weight: 900;
      text-decoration: none; cursor: pointer; transition: opacity 150ms ease;
    }
    .dark .cf-primary { color: #060b17; }
    @media (hover: hover) { .cf-primary:hover { opacity: 0.95; } }
    .cf-primary:disabled { opacity: 0.4; cursor: not-allowed; }
    .cf-primary:focus-visible, .cf-secondary:focus-visible, .cf-back:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .cf-secondary {
      display: inline-flex; align-items: center; justify-content: center; min-height: 3.125rem; padding: 0 1.25rem; border-radius: 999px;
      border: 1px solid rgb(203 213 225); background: transparent; color: var(--cf-ink); font: inherit; font-size: 1rem; font-weight: 700; cursor: pointer; text-decoration: none;
    }
    .dark .cf-secondary { border-color: rgb(255 255 255 / 0.15); }

    /* Calendar */
    .cf-sched-head { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; }
    .cf-tz {
      -webkit-appearance: none; appearance: none; min-height: 2.5rem; padding: 0 2.25rem 0 0.9rem; border-radius: 0.75rem;
      border: 1px solid var(--cf-field-line); background: var(--cf-field) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 0.75rem center / 1rem;
      color: inherit; font: inherit; font-size: 0.875rem; font-weight: 600; cursor: pointer;
    }
    .cf-tz:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .cf-sched { margin-top: 1rem; display: grid; grid-template-columns: minmax(0, 1fr) 11.5rem; gap: 0.85rem; }
    .cf-cal, .cf-slots { border: 1px solid var(--cf-line); border-radius: 1rem; }
    .cf-cal { padding: 0.9rem 0.9rem 0.75rem; }
    .cf-cal-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.6rem; }
    .cf-cal-head strong { font-size: 1rem; font-weight: 800; color: var(--cf-ink); }
    .cf-nav { width: 2.1rem; height: 2.1rem; border-radius: 999px; border: 0; background: transparent; color: var(--cf-ink); font-size: 1.2rem; cursor: pointer; display: grid; place-items: center; }
    @media (hover: hover) { .cf-nav:hover:not(:disabled) { background: rgb(241 245 249); } }
    @media (hover: hover) { .dark .cf-nav:hover:not(:disabled) { background: #121b30; } }
    .cf-nav:disabled { color: rgb(203 213 225); cursor: default; }
    .dark .cf-nav:disabled { color: rgb(255 255 255 / 0.2); }
    .cf-nav:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .cf-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 0.2rem; text-align: center; }
    .cf-dow { padding: 0.25rem 0 0.4rem; font-size: 0.72rem; font-weight: 700; color: var(--cf-muted); }
    .cf-date { aspect-ratio: 1; max-height: 2.6rem; width: 100%; border-radius: 999px; border: 0; background: transparent; font: inherit; font-size: 0.9rem; font-weight: 500; color: rgb(203 213 225); cursor: default; }
    .dark .cf-date { color: rgb(255 255 255 / 0.22); }
    .cf-date.is-open { color: rgb(var(--color-brand)); font-weight: 800; background: rgb(var(--color-brand) / 0.08); cursor: pointer; }
    @media (hover: hover) { .cf-date.is-open:hover { background: rgb(var(--color-brand) / 0.16); } }
    .cf-date[aria-pressed="true"] { background: rgb(var(--color-brand)); color: #fff; }
    .dark .cf-date[aria-pressed="true"] { color: #060b17; }
    .cf-date:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .cf-slots { display: flex; flex-direction: column; min-height: 0; padding: 0.9rem 0.75rem; }
    .cf-slots-title { padding: 0 0.25rem 0.6rem; font-size: 0.85rem; font-weight: 800; color: var(--cf-ink); }
    .cf-slots-empty { margin: auto; padding: 1rem; text-align: center; font-size: 0.875rem; color: var(--cf-muted); }
    .cf-times { display: grid; gap: 0.45rem; overflow-y: auto; max-height: 17.5rem; padding: 0.1rem 0.25rem; }
    .cf-time { min-height: 2.75rem; border-radius: 999px; border: 2px solid rgb(var(--color-brand) / 0.35); background: transparent; color: rgb(var(--color-brand)); font: inherit; font-size: 0.9rem; font-weight: 800; cursor: pointer; transition: border-color 150ms ease, background-color 150ms ease; }
    @media (hover: hover) { .cf-time:hover { border-color: rgb(var(--color-brand)); } }
    .cf-time[aria-pressed="true"] { background: rgb(var(--color-brand)); border-color: rgb(var(--color-brand)); color: #fff; }
    .dark .cf-time[aria-pressed="true"] { color: #060b17; }
    .cf-time:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }

    /* Confirmation: same check badge as the trial confirmation */
    .cf-done { text-align: center; }
    .cf-done-title { font-size: 1.5rem; font-weight: 900; letter-spacing: -0.02em; line-height: 1.2; color: var(--cf-ink); outline: none; }
    .cf-done .cf-note { margin-top: 0.4rem; }
    .cf-done-next { margin-top: 1.25rem; text-align: left; }
    .cf-foot-split > * { flex: 1; }
    .cf-foot-split > .cf-back { flex: none; }
    .cf-lead { margin-top: 0.5rem; }
    .cf-done-icon { width: 3.5rem; height: 3.5rem; margin: 0 auto 1rem; border-radius: 999px; display: grid; place-items: center; background: rgb(var(--color-success) / 0.12); color: rgb(var(--color-success)); }
    .dark .cf-done-icon { background: rgb(var(--color-success) / 0.15); }
    .cf-done-icon svg { width: 1.6rem; height: 1.6rem; }
    .cf-summary { margin-top: 1.25rem; text-align: left; border: 1px solid var(--cf-line); border-radius: 1rem; overflow: hidden; }
    .cf-summary div { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); gap: 0.75rem; padding: 0.75rem 1rem; font-size: 0.9rem; }
    .cf-summary div + div { border-top: 1px solid var(--cf-line); }
    .cf-summary dt { color: var(--cf-muted); font-weight: 600; }
    .cf-summary dd { margin: 0; font-weight: 700; color: var(--cf-ink); overflow-wrap: anywhere; }

    @media (max-width: 639px) {
      #consultation-modal { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; border: 0; border-radius: 0; }
      .cf-head { padding: 1rem 4rem 1rem 1.1rem; }
      .cf-title { margin-top: 0; font-size: 1.25rem; }
      .cf-eyebrow { display: none; }
      .cf-tz { min-height: 2.75rem; font-size: 1rem; }
      .cf-nav { width: 2.75rem; height: 2.75rem; }
      .cf-summary div { grid-template-columns: 5.75rem minmax(0, 1fr); gap: 0.5rem; }
      .cf-close { top: 0.85rem; right: 0.85rem; }
      .cf-body { padding: 1.25rem 1.1rem 0; }
      .cf-spacer { flex-basis: 1.5rem; }
      .cf-foot { margin: 0 -1.1rem; padding: 0.85rem 1.1rem calc(0.85rem + env(safe-area-inset-bottom)); box-shadow: 0 -10px 18px -12px rgb(15 23 42 / 0.25); }
      .dark .cf-foot { box-shadow: 0 -10px 18px -12px rgb(0 0 0 / 0.7); }
      .cf-cols, .cf-row { grid-template-columns: minmax(0, 1fr); }
      .cf-sched { grid-template-columns: minmax(0, 1fr); }
      .cf-times { grid-template-columns: repeat(3, minmax(0, 1fr)); max-height: none; }
      .cf-foot-split { flex-direction: column-reverse; align-items: stretch; gap: 0.6rem; }
      .cf-foot-split > .cf-back { align-self: center; }
    }
`;

// Client script (no template literals inside, so backslashes and "$" are literal).
const SCRIPT = String.raw`
(function () {
  var dialog = document.getElementById("consultation-modal");
  if (!dialog) return;
  var CFG = JSON.parse(document.getElementById("consultation-flow-data").textContent);
  var ICONS = CFG.icons;
  var prefix = dialog.getAttribute("data-prefix") || "";
  var body = dialog.querySelector(".cf-body");
  var $ = function (s) { return dialog.querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  var state, step, trail, shownStep, refocus;

  function localZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return CFG.teamTimeZone; } }
  function fresh(preset) {
    var zone = localZone();
    return {
      role: "parent", name: "", email: "", phone: "", parentName: "", parentEmail: "", parentPhone: "",
      track: "", course: "", grade: "", level: "", goal: "", blockers: [], start: "", format: "", budget: "", decision: "",
      tz: CFG.timeZones.some(function (z) { return z[0] === zone; }) ? zone : CFG.teamTimeZone, view: null, dateKey: "", slot: null,
      presetCourse: !!(preset && preset.course), presetFormat: !!(preset && preset.format)
    };
  }
  function course() { return CFG.courses[state.course]; }
  function q(key) { var t = CFG.questions[state.track] || {}; return t[key]; }
  // Before a course is chosen, count the longest path so the step total doesn't jump later.
  function has(key) { return state.track ? !!q(key) : true; }
  function isStudent() { return state.role === "student"; }
  function isExamTrack() { return state.course && !course().oneOnOneOnly; }

  var FLOW = [
    ["contact", function () { return true; }],
    ["track", function () { return !state.presetCourse; }],
    ["course", function () { return !state.presetCourse; }],
    ["grade", function () { return true; }],
    ["level", function () { return has("level"); }],
    ["goal", function () { return has("goal"); }],
    ["blockers", function () { return has("blockers"); }],
    ["start", function () { return true; }],
    ["format", function () { return (!state.course || isExamTrack()) && !state.presetFormat; }],
    ["budget", function () { return state.format !== "On-Demand Course"; }],
    // Students always bring a parent (their details are taken in step 1), so they skip this question.
    ["decision", function () { return !isStudent(); }],
    ["schedule", function () { return true; }]
  ];
  function path() { return FLOW.filter(function (s) { return s[1](); }).map(function (s) { return s[0]; }); }
  function next() {
    var p = path(), i = p.indexOf(step);
    if (step !== "contact") saveLead("progress");
    if (step === "format" && state.format === "On-Demand Course" && course().trial && !state.sawTrial) { state.sawTrial = true; return go("trial"); }
    if (step === "budget" && state.budget === CFG.budget[2]) return go("notnow");
    go(p[i + 1]);
  }
  function go(s) { if (step && step !== s) trail.push(step); step = s; render(); }
  function back() { if (trail.length) { step = trail.pop(); render(); } }

  function saveLead(stage) {
    var data = Object.assign({ stage: stage, page: location.pathname, courseName: state.course ? course().name : "" }, state);
    // DEV: send "data" to the CRM (create on stage "contact", update afterwards). Stages: contact, progress, not-now, booked.
    // For students, parentName / parentEmail / parentPhone hold the parent who must join the call.
    if (window.console) console.info("Consultation lead", data);
  }

  function header() {
    var p = path(), i = p.indexOf(step === "trial" ? "format" : step), total = p.length;
    var shown = i < 0 ? total : i + 1, end = step === "done" || step === "notnow";
    $("[data-cf-count]").textContent = end ? (step === "done" ? "All set" : "") : "Step " + shown + " of " + total;
    $("[data-cf-bar]").style.width = (end ? 100 : Math.max(6, Math.round((shown / total) * 100))) + "%";
    var line = $("[data-cf-course]");
    if (state.course) {
      line.hidden = false;
      $("[data-cf-course-name]").textContent = course().name + (state.format && state.format !== "Help me choose" ? " · " + state.format : "");
      $("[data-cf-change]").hidden = end;
    } else line.hidden = true;
  }

  function options(list, value, cols) {
    return '<div class="cf-options' + (cols ? " cf-cols" : "") + '">' + list.map(function (o) {
      var label = Array.isArray(o) ? o[0] : o, sub = Array.isArray(o) ? o[1] : "";
      return '<button type="button" class="cf-opt" data-pick="' + esc(label) + '" aria-pressed="' + (value === label) + '"><span>' + esc(label) + (sub ? "<small>" + esc(sub) + "</small>" : "") + '</span><span class="cf-tick">' + ICONS.check + "</span></button>";
    }).join("") + "</div>";
  }
  function checks(list, values) {
    return '<div class="cf-options">' + list.map(function (label) {
      return '<label class="cf-opt"><span>' + esc(label) + '</span><input type="checkbox" value="' + esc(label) + '"' + (values.indexOf(label) > -1 ? " checked" : "") + " /></label>";
    }).join("") + "</div>";
  }
  function fill(t) { return t.replace("{course}", state.course ? course().name : "this course"); }
  function question(text, hint) { return '<h3 class="cf-q" tabindex="-1">' + esc(text) + "</h3>" + (hint ? '<p class="cf-hint">' + esc(hint) + "</p>" : ""); }
  function foot(primary, o) {
    o = o || {};
    var showBack = trail.length > 0;
    if (!primary && !showBack) return "";
    return '<div class="cf-spacer"></div><div class="cf-foot">' + (showBack ? '<button type="button" class="cf-back" data-cf-back><span aria-hidden="true">&larr;</span> Back</button>' : "") +
      (primary ? '<button type="' + (o.submit ? "submit" : "button") + '" class="cf-primary font-display" data-cf-next' + (o.disabled ? " disabled" : "") + ">" + primary + "</button>" : "") + "</div>";
  }
  function field(id, label, value, attrs, optional) {
    return '<div><label class="cf-label" for="' + id + '">' + label + (optional ? " <em>(optional)</em>" : "<i aria-hidden=\"true\">*</i>") + '</label><input class="cf-field" id="' + id + '" value="' + esc(value) + '" ' + attrs + (optional ? "" : " required") + " /></div>";
  }

  function render() {
    header();
    var h = "";
    if (step === "contact") {
      var st = isStudent();
      h = '<form data-cf-contact novalidate>' + question(st ? "Let’s start with your details" : "Let’s start with your contact details") +
        '<div class="cf-seg" role="group" aria-label="I am a"><button type="button" data-role="parent" aria-pressed="' + !st + '">I’m a parent</button><button type="button" data-role="student" aria-pressed="' + st + '">I’m a student</button></div>' +
        '<div class="cf-fields">' +
          field("cf-name", st ? "Your name" : "Parent name", state.name, 'autocomplete="name" placeholder="Full name"') +
          '<div class="cf-row">' +
            field("cf-email", st ? "Your email" : "Email", state.email, 'type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"') +
            field("cf-phone", st ? "Your phone" : "Phone", state.phone, 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(555) 234-5678"', st) +
          "</div></div>" +
        (st ? '<div class="cf-group"><p class="cf-group-title">Your parent or guardian</p><p class="cf-hint">A parent or guardian joins every call, so we’ll send the invite to them too.</p><div class="cf-fields">' +
          field("cf-pname", "Parent name", state.parentName, 'autocomplete="off" placeholder="Full name"') +
          '<div class="cf-row">' +
            field("cf-pemail", "Parent email", state.parentEmail, 'type="email" inputmode="email" autocomplete="off" placeholder="parent@example.com"') +
            field("cf-pphone", "Parent phone", state.parentPhone, 'type="tel" inputmode="tel" autocomplete="off" placeholder="(555) 234-5678"') +
          "</div></div></div>" : "") +
        '<p class="cf-privacy">' + LOCK + "We only use these details to contact you about your student.</p>" +
        '<p class="cf-error" data-cf-error role="alert" hidden></p>' + foot("Continue", { submit: true }) + "</form>";
    } else if (step === "track") {
      h = question(isStudent() ? "What do you need help with?" : "What does your student need help with?") + options(CFG.tracks.map(function (t) { return t.label; }), state.track ? trackLabel(state.track) : "") + foot("");
    } else if (step === "course") {
      var t = CFG.tracks.filter(function (x) { return x.id === state.track; })[0];
      h = question("Which one?") + '<div class="cf-options cf-cols">' + t.courses.map(function (k) {
        return '<button type="button" class="cf-opt" data-course-pick="' + esc(k) + '" aria-pressed="' + (state.course === k) + '"><span>' + esc(CFG.courses[k].name) + '</span><span class="cf-tick">' + ICONS.check + "</span></button>";
      }).join("") + "</div>" + foot("");
    } else if (step === "grade") {
      h = question(isStudent() ? "What grade are you in?" : "What grade is your student in?") + options(CFG.grades, state.grade, true) + foot("");
    } else if (step === "level" || step === "goal") {
      var qq = q(step);
      h = question(fill(qq[0])) + options(qq[1], state[step]) + foot("");
    } else if (step === "blockers") {
      var qb = q("blockers");
      h = question(fill(qb[0]), "Select all that apply") + checks(qb[1], state.blockers) + foot("Continue");
    } else if (step === "start") {
      h = question("When would you like to start?") + options(CFG.starts, state.start, true) + foot("");
    } else if (step === "format") {
      h = question("Which option are you leaning toward?") + options(CFG.formats, state.format) + foot("");
    } else if (step === "trial") {
      h = question("You can start right away") + '<p class="cf-note cf-lead">The ' + esc(course().name) + " On-Demand Course comes with a 3-day free trial, so your student can start today without a call.</p>" +
        '<div class="cf-spacer"></div><div class="cf-foot cf-foot-split"><button type="button" class="cf-back" data-cf-back><span aria-hidden="true">&larr;</span> Back</button><button type="button" class="cf-secondary" data-cf-next>Talk With Our Team</button><a class="cf-primary font-display" data-cf-trial>Start the Free Trial</a></div>';
    } else if (step === "budget") {
      var ap = course() && course().track === "ap";
      var note = state.format === "Live Group Cohort"
        ? "Our live cohorts are a personalized program and a real investment. Tuition depends on the cohort and its length, and we’ll go over it on the call."
        : ap ? "Our programs are personalized and a real investment. <strong>1-on-1 plans for AP courses start at " + esc(CFG.apFrom) + ".</strong>"
        : "Our programs are personalized and a real investment. We’ll go over pricing for your student’s plan on the call.";
      h = '<p class="cf-callout">' + note + "</p>" + question("If we’re a good fit, what best describes your family’s situation?") + options(CFG.budget, state.budget) + foot("");
    } else if (step === "decision") {
      h = question("Who will join the call?") + options(CFG.decision, state.decision) + foot("");
    } else if (step === "schedule") {
      h = '<p class="cf-callout"><strong>Great, you’re a good fit for a call with our team.</strong> ' + (isStudent() ? "We’ll send the invite to you and " + esc(state.parentName || "your parent") + "." : "Pick the time that works best.") + "</p>" +
        '<div class="cf-sched-head">' + question("Select a date and time") + '<select class="cf-tz" data-cf-tz aria-label="Time zone">' + CFG.timeZones.map(function (z) { return '<option value="' + z[0] + '"' + (z[0] === state.tz ? " selected" : "") + ">" + z[1] + "</option>"; }).join("") + "</select></div>" +
        '<div class="cf-sched">' + calendar() + slotList() + "</div>" + foot("Book My " + CFG.callMinutes + "-Minute Call", { disabled: !state.slot });
    } else if (step === "notnow") {
      var c = course();
      h = '<div class="cf-done"><h3 class="cf-done-title font-display" tabindex="-1">Thanks for letting us know</h3><p class="cf-note">We’ll email you at <strong>' + esc(state.email) + "</strong> with a few options that fit, and you can book a call anytime.</p>" +
        (c && c.trial ? '<p class="cf-note cf-done-next">Want to start on your own first? The ' + esc(c.name) + " On-Demand Course is $79 a month and starts with a 3-day free trial.</p>" : "") + "</div>" +
        '<div class="cf-spacer"></div><div class="cf-foot cf-foot-split"><button type="button" class="cf-secondary" data-cf-close>Close</button>' + (c && c.trial ? '<a class="cf-primary font-display" data-cf-trial>See the On-Demand Course</a>' : "") + "</div>";
      saveLead("not-now");
    } else if (step === "done") {
      var s = new Date(state.slot);
      var invite = isStudent() ? esc(state.email) + " and " + esc(state.parentEmail) : esc(state.email);
      h = '<div class="cf-done"><div class="cf-done-icon">' + ICONS.check + '</div><h3 class="cf-done-title font-display" tabindex="-1">You’re booked</h3><p class="cf-note">A calendar invite is on its way.</p>' +
        '<dl class="cf-summary"><div><dt>When</dt><dd>' + esc(fmt(s, { weekday: "long", month: "long", day: "numeric" })) + " at " + esc(fmt(s, { hour: "numeric", minute: "2-digit" })) + " " + esc(tzName(state.tz)) + "</dd></div>" +
        "<div><dt>Call</dt><dd>" + CFG.callMinutes + " minutes, by phone or video</dd></div>" +
        (state.course ? "<div><dt>Program</dt><dd>" + esc(course().name) + "</dd></div>" : "") +
        "<div><dt>Invite sent to</dt><dd>" + invite + "</dd></div></dl>" +
        '<p class="cf-note cf-done-next">On the call we’ll talk through your student’s goals, recommend the option that fits, and share exact pricing and schedules before anything is booked.</p></div>' +
        '<div class="cf-spacer"></div><div class="cf-foot cf-foot-split"><button type="button" class="cf-secondary" data-cf-close>Done</button><button type="button" class="cf-primary font-display" data-cf-ics>Add to Calendar</button></div>';
    }
    // Animate only when the step changes, not when picking a date or time within it.
    var isNew = shownStep !== step; shownStep = step;
    var keepScroll = isNew ? 0 : body.scrollTop;
    body.innerHTML = '<div class="cf-step' + (isNew ? " is-new" : "") + '">' + h + "</div>";
    [].forEach.call(body.querySelectorAll("[data-cf-trial]"), function (a) { a.setAttribute("href", prefix + course().trial); });
    body.scrollTop = keepScroll;
    var focusEl = body.querySelector(".cf-q, .cf-done-title");
    if (focusEl && isNew) focusEl.focus({ preventScroll: true });
    if (!isNew && refocus) { var again = body.querySelector(refocus); if (again && !again.disabled) again.focus({ preventScroll: true }); }
    refocus = null;
  }

  function tzName(zone) { var z = CFG.timeZones.filter(function (x) { return x[0] === zone; })[0]; return z ? z[1] : zone; }
  function trackLabel(id) { var t = CFG.tracks.filter(function (x) { return x.id === id; })[0]; return t ? t.label : ""; }

  /* ---------- Calendar (sample availability: DEV replace with the booking tool's open times) ---------- */
  function fmt(d, o) { return d.toLocaleString("en-US", Object.assign({ timeZone: state.tz }, o)); }
  function partsIn(d, zone) {
    var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
      .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return p;
  }
  function keyIn(d, zone) { var p = partsIn(d, zone); return p.year + "-" + p.month + "-" + p.day; }
  function wallToUtc(y, m, d, hh, mm, zone) {
    var guess = Date.UTC(y, m, d, hh, mm);
    var p = partsIn(new Date(guess), zone);
    var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
    return guess - (asUtc - guess);
  }
  var slotCache = null;
  function allSlots() {
    if (slotCache) return slotCache;
    var out = [], now = Date.now(), team = CFG.teamTimeZone;
    var t = partsIn(new Date(), team), y = +t.year, m = +t.month - 1, d = +t.day;
    for (var i = 1; i <= 35; i++) {
      var day = new Date(Date.UTC(y, m, d + i)), dow = day.getUTCDay();
      if (dow === 0 || dow === 6) continue;
      CFG.teamSlotTimes.forEach(function (hm) {
        var s = wallToUtc(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), +hm.slice(0, 2), +hm.slice(3), team);
        if (s > now + 12 * 3600000) out.push(s);
      });
    }
    return (slotCache = out.sort(function (a, b) { return a - b; }));
  }
  function slotsByDay() {
    var map = {};
    allSlots().forEach(function (s) { var k = keyIn(new Date(s), state.tz); (map[k] = map[k] || []).push(s); });
    return map;
  }
  function monthOf(key) { var p = key.split("-"); return { y: +p[0], m: +p[1] - 1 }; }
  function calendar() {
    var byDay = slotsByDay(), keys = Object.keys(byDay).sort();
    var first = monthOf(keys[0]), last = monthOf(keys[keys.length - 1]);
    if (!state.view) state.view = state.dateKey ? monthOf(state.dateKey) : first;
    var v = state.view, label = new Date(Date.UTC(v.y, v.m, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
    var atFirst = v.y * 12 + v.m <= first.y * 12 + first.m, atLast = v.y * 12 + v.m >= last.y * 12 + last.m;
    var startDow = new Date(Date.UTC(v.y, v.m, 1)).getUTCDay(), days = new Date(Date.UTC(v.y, v.m + 1, 0)).getUTCDate();
    var cells = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(function (n) { return '<span class="cf-dow" aria-hidden="true">' + n + "</span>"; });
    for (var b = 0; b < startDow; b++) cells.push("<span></span>");
    for (var dd = 1; dd <= days; dd++) {
      var key = v.y + "-" + String(v.m + 1).padStart(2, "0") + "-" + String(dd).padStart(2, "0");
      var open = !!byDay[key], name = new Date(Date.UTC(v.y, v.m, dd)).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
      cells.push(open
        ? '<button type="button" class="cf-date is-open" data-date="' + key + '" aria-pressed="' + (state.dateKey === key) + '" aria-label="' + name + ', available">' + dd + "</button>"
        : '<button type="button" class="cf-date" disabled aria-label="' + name + ', unavailable">' + dd + "</button>");
    }
    return '<div class="cf-cal"><div class="cf-cal-head"><button type="button" class="cf-nav" data-month="-1" aria-label="Previous month"' + (atFirst ? " disabled" : "") + '>&lsaquo;</button><strong aria-live="polite">' + label +
      '</strong><button type="button" class="cf-nav" data-month="1" aria-label="Next month"' + (atLast ? " disabled" : "") + '>&rsaquo;</button></div><div class="cf-grid">' + cells.join("") + "</div></div>";
  }
  function slotList() {
    if (!state.dateKey) return '<div class="cf-slots"><p class="cf-slots-title">Available times</p><p class="cf-slots-empty">Select a date to see available times</p></div>';
    var list = slotsByDay()[state.dateKey] || [];
    var p = state.dateKey.split("-"), title = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
    return '<div class="cf-slots"><p class="cf-slots-title">' + title + '</p><div class="cf-times" role="group" aria-label="Available times">' + list.map(function (s) {
      return '<button type="button" class="cf-time" data-slot="' + s + '" aria-pressed="' + (state.slot === s) + '">' + fmt(new Date(s), { hour: "numeric", minute: "2-digit" }) + "</button>";
    }).join("") + "</div></div>";
  }
  function ics() {
    var s = new Date(state.slot), e = new Date(state.slot + CFG.callMinutes * 60000);
    var f = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
    var text = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Master Your Courses//Booking//EN", "BEGIN:VEVENT", "UID:" + state.slot + "@masteryourcourses.com", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(s), "DTEND:" + f(e),
      "SUMMARY:Call with Master Your Courses" + (state.course ? " (" + course().name + ")" : ""), "DESCRIPTION:A " + CFG.callMinutes + "-minute call with our team about your student’s goals.", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
    a.download = "master-your-courses-call.ics"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Events ---------- */
  body.addEventListener("click", function (e) {
    var t = e.target.closest("button, a"); if (!t || t.disabled) return;
    if (t.hasAttribute("data-cf-back")) return back();
    if (t.hasAttribute("data-cf-close")) return dialog.close();
    if (t.hasAttribute("data-cf-ics")) return ics();
    if (t.dataset.role) { keepContact(); state.role = t.dataset.role; return render(); }
    if (t.dataset.coursePick) { state.course = t.dataset.coursePick; state.format = course().oneOnOneOnly ? "1-on-1 Mentorship" : ""; return next(); }
    if (t.dataset.month || t.dataset.date || t.dataset.slot) refocus = t.dataset.month ? '[data-month="' + t.dataset.month + '"]' : t.dataset.date ? '[data-date="' + t.dataset.date + '"]' : '[data-slot="' + t.dataset.slot + '"]';
    if (t.dataset.month) { state.view = { y: state.view.y, m: state.view.m + (+t.dataset.month) }; if (state.view.m < 0) state.view = { y: state.view.y - 1, m: 11 }; if (state.view.m > 11) state.view = { y: state.view.y + 1, m: 0 }; return render(); }
    if (t.dataset.date) { state.dateKey = t.dataset.date; state.slot = null; return render(); }
    if (t.dataset.slot) { state.slot = +t.dataset.slot; return render(); }
    if (t.dataset.pick !== undefined) {
      var v = t.dataset.pick;
      if (step === "track") { var tr = CFG.tracks.filter(function (x) { return x.label === v; })[0]; if (state.track !== tr.id) { state.track = tr.id; state.course = ""; } }
      else state[step] = v;
      return next();
    }
    if (t.hasAttribute("data-cf-next")) {
      if (step === "blockers") state.blockers = [].map.call(body.querySelectorAll("input:checked"), function (i) { return i.value; });
      if (step === "schedule") {
        if (!state.slot) return;
        // DEV: create the booking in the calendar tool (invite the parent too for students), then send the confirmation email.
        saveLead("booked");
        return go("done");
      }
      if (step === "trial") return go(path()[path().indexOf("format") + 1]);
      if (t.type !== "submit") return next();
    }
  });
  body.addEventListener("change", function (e) {
    if (e.target.matches("[data-cf-tz]")) {
      state.tz = e.target.value; state.view = null;
      if (state.slot) state.dateKey = keyIn(new Date(state.slot), state.tz);
      if (state.dateKey && !slotsByDay()[state.dateKey]) state.dateKey = "";
      render();
      var tzSel = body.querySelector("[data-cf-tz]"); if (tzSel) tzSel.focus();
    }
  });
  function val(id) { var el = $("#" + id); return el ? el.value.trim() : ""; }
  function keepContact() {
    if (!$("#cf-name")) return;
    state.name = val("cf-name"); state.email = val("cf-email"); state.phone = val("cf-phone");
    if ($("#cf-pname")) { state.parentName = val("cf-pname"); state.parentEmail = val("cf-pemail"); state.parentPhone = val("cf-pphone"); }
  }
  var emailOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
  var phoneOk = function (v) { return v.replace(/\D/g, "").length >= 10; };
  body.addEventListener("submit", function (e) {
    e.preventDefault();
    keepContact();
    var checksList = [["cf-name", !!state.name], ["cf-email", emailOk(state.email)]];
    if (isStudent()) {
      if (state.phone) checksList.push(["cf-phone", phoneOk(state.phone)]);
      checksList.push(["cf-pname", !!state.parentName], ["cf-pemail", emailOk(state.parentEmail) && state.parentEmail.toLowerCase() !== state.email.toLowerCase()], ["cf-pphone", phoneOk(state.parentPhone)]);
    } else checksList.push(["cf-phone", phoneOk(state.phone)]);
    var firstBad = null;
    checksList.forEach(function (c) { var el = $("#" + c[0]); if (!el) return; el.setAttribute("aria-invalid", String(!c[1])); if (!c[1] && !firstBad) firstBad = el; });
    var err = $("[data-cf-error]");
    if (firstBad) {
      err.textContent = isStudent() && state.parentEmail && state.parentEmail.toLowerCase() === state.email.toLowerCase()
        ? "Please add your parent’s own email address, so they get the invite too."
        : isStudent() ? "Please add your name and email, plus your parent’s name, email and phone." : "Please add your name, a valid email and a phone number.";
      err.hidden = false; firstBad.focus(); return;
    }
    err.hidden = true;
    // DEV: create the lead now, so families who stop partway can still be contacted.
    saveLead("contact");
    next();
  });

  $("[data-cf-change]").addEventListener("click", function () {
    state.presetCourse = false; state.presetFormat = false; state.course = ""; state.track = ""; state.format = "";
    trail = ["contact"]; step = "track"; render();
  });
  document.getElementById("consultation-modal-close").addEventListener("click", function () { dialog.close(); });

  function open(opts) {
    if (typeof window.closeAllMegaMenus === "function") window.closeAllMegaMenus();
    if (dialog.open) return;
    var given = {};
    Object.keys(opts || {}).forEach(function (k) { if (opts[k]) given[k] = opts[k]; });
    var preset = Object.assign({}, window.MYC_CONSULT_DEFAULT || {}, given);
    if (preset.course && !CFG.courses[preset.course]) preset.course = "";
    var sameCourse = state && (preset.course || "") === (state.presetCourse ? state.course : "");
    if (!state || !sameCourse || step === "done" || step === "notnow") {
      state = fresh(preset); trail = []; step = "contact";
      if (preset.course) { state.course = preset.course; state.track = CFG.courses[preset.course].track; }
      if (state.course && course().oneOnOneOnly) { state.format = "1-on-1 Mentorship"; state.presetFormat = true; }
      else if (preset.format) state.format = preset.format;
    }
    render();
    dialog.showModal();
    var f = body.querySelector(".cf-q"); if (f) f.focus({ preventScroll: true });
  }
  window.openConsultationModal = open;
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open-consultation]");
    if (!b || dialog.contains(b)) return;
    e.preventDefault();
    open({ course: b.dataset.course || undefined, format: b.dataset.format || undefined });
  });
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  }
})();
`;

/** Style, dialog and script for the booking flow. `prefix` is the page's relative path to the site root. */
export function renderConsultationFlow(prefix = "") {
  const data = { ...FLOW_CONFIG, ...consultCatalog(), icons: { check: ICON.check } };
  return `<!-- consultation-flow -->
  <style id="consultation-flow-css">${CSS}  </style>
  <dialog id="consultation-modal" closedby="any" aria-labelledby="consultation-modal-title" data-prefix="${prefix}">
    <div class="cf-head">
      <span class="cf-eyebrow font-display">30-Minute Call</span>
      <h2 id="consultation-modal-title" class="cf-title font-display">Book a Call With Our Team</h2>
      <p class="cf-course" data-cf-course hidden><span>For <strong data-cf-course-name></strong></span><button type="button" class="cf-change" data-cf-change>Change</button></p>
      <div class="cf-progress"><span class="cf-count" data-cf-count></span><div class="cf-bar"><span data-cf-bar style="width:0%"></span></div></div>
      <button type="button" id="consultation-modal-close" class="cf-close" aria-label="Close">${ICON.close}</button>
    </div>
    <div class="cf-body" aria-live="polite"></div>
  </dialog>
  <script type="application/json" id="consultation-flow-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
  <script id="consultation-flow-script">${SCRIPT}</script>
  <!-- /consultation-flow -->`;
}

/** Shell helper: page preset for the booking flow (course key and optional format). */
export function renderConsultDefault(consult) {
  if (!consult || !consult.course) return "";
  return `<script>window.MYC_CONSULT_DEFAULT = ${JSON.stringify(consult)};</script>`;
}
