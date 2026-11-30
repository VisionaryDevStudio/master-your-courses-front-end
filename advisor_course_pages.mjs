/*
 * Advisor course pages: one real page per course that is not fully launched yet.
 * Families read what the course covers and the three ways to learn, then send a short request
 * from a pop-up so the team can contact them about enrollment.
 *
 * Launching a course in full: add its key to FULL_COURSES and give it its own page renderer
 * (as AP Biology has). Everything else (menus, sitemap, phases) follows the course lists here.
 *
 * Front-end prototype: the developer connects the form at the "DEV:" line in renderAdvisorScript.
 * Copy rules: no em-dashes in <main>, no "free consultation" / "no-obligation", never "self paced",
 * no prices, dates or outcome promises for courses that are not launched.
 */
import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { buildBreadcrumbSchema } from "./seo_schemas.mjs";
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
const SERVICE_BY_PATH = new Map(ONE_ON_ONE_SERVICES.map(c => [c.path, c]));
export const isOneOnOneServicePath = path => SERVICE_BY_PATH.has(path);

/** Release phase of a course or service page (1 unless its track or entry says otherwise). */
export function coursePagePhase(path) {
  const item = ALL_COURSES.find(c => c.path === path) || SERVICE_BY_PATH.get(path);
  if (item) return item.phase || COURSE_TRACKS[item.track].phase || 1;
  const trackId = Object.keys(COURSE_TRACKS).find(id => COURSE_TRACKS[id].overviewPath === path);
  return trackId ? COURSE_TRACKS[trackId].phase || 1 : 0;
}

const SHORT_NAMES = { sat: "the Digital SAT", act: "the ACT", psat: "the PSAT", mcat: "the MCAT", dat: "the DAT" };
const H1_NAMES = { sat: "Digital SAT Prep", act: "ACT Prep", psat: "PSAT & National Merit Prep", mcat: "MCAT Prep", dat: "DAT Prep" };

const noDash = text => String(text).replace(/\s*—\s*/g, ", ");
const sentence = text => {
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
const ADVISOR_BY_PATH = new Map(ADVISOR_COURSES.map(c => [c.path, c]));
const OVERVIEW_BY_PATH = new Map(Object.entries(COURSE_TRACKS).map(([id, t]) => [t.overviewPath, id]));

export const isAdvisorCoursePath = path => ADVISOR_BY_PATH.has(path);
export const isTrackOverviewPath = path => OVERVIEW_BY_PATH.has(path);

const ICON_ARROW = `<svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const ICON_CHECK = `<svg aria-hidden="true" class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
const BTN_PRIMARY = "min-h-[52px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";
const BTN_SECONDARY = "min-h-[52px] px-7 py-3.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors";

const FORMATS = [
  {
    value: "1-on-1 Mentorship",
    title: "1-on-1 Mentorship",
    text: "A private mentor and a plan built around your student’s class, goals and schedule, with help between sessions.",
    icon: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>'
  },
  {
    value: "Live Group Cohort",
    title: "Live Group Cohort",
    text: "Live classes on a weekly schedule with other motivated students, plus practice and feedback along the way.",
    icon: '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M15 15.5a4.5 4.5 0 0 1 6 4.5"/>'
  },
  {
    value: "On-Demand Course",
    title: "On-Demand Course",
    text: "Video lessons and exam-style practice your student can work through whenever it fits their week.",
    icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8.5 4 2-4 2z"/><path d="M8 21h8"/>'
  }
];

const STEPS = [
  ["Tell us about your student", "Send the short form with your student’s grade and the option you’re leaning toward."],
  ["Talk with our team", "We’ll reach out to learn about their goals and walk you through schedules and pricing."],
  ["Get started", "Pick the option that fits, and your student begins."]
];

function faqs(course) {
  return [
    ["How do we get started?", `Send the short form on this page. Someone from our team will contact you to learn about your student’s goals for ${course.shortName} and walk you through the options.`],
    ["How much does it cost?", "It depends on the option and how much support your student needs. We’ll go over pricing with you before anything is booked."],
    ["Which option is right for my student?", "If you’re not sure, choose “Not sure yet” in the form. We’ll recommend an option based on your student’s goals, schedule and current level."]
  ];
}

const GRADES = ["Grades 6–8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "University", "Other"];
const FIELD = "adv-field";
const LABEL = "block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1";

function renderAdvisorDialog(course, { askFormat = true } = {}) {
  return `<dialog id="advisor-request-dialog" closedby="any" aria-labelledby="advisor-dialog-title" class="adv-dialog">
      <div class="flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 sm:pt-6 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <span class="inline-block text-[11px] font-extrabold uppercase tracking-widest text-brand font-display mb-1">${escapeHtml(course.name)}</span>
          <h2 id="advisor-dialog-title" tabindex="-1" class="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-950 dark:text-white focus:outline-none">Talk to Our Team</h2>
        </div>
        <button type="button" data-advisor-close aria-label="Close" class="shrink-0 w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="adv-body p-5 sm:p-6 overflow-y-auto">
        <form id="advisor-request-form" class="space-y-4" novalidate>
          <input type="hidden" name="course" value="${escapeHtml(course.name)}" />
          <input type="hidden" name="course_key" value="${escapeHtml(course.key)}" />
          <p class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Tell us a little about your student and we’ll contact you to talk through the options for ${escapeHtml(course.shortName)}.</p>
          <fieldset>
            <legend class="visually-hidden">I am a</legend>
            <div class="grid grid-cols-2 gap-2">
              <label class="adv-choice"><input type="radio" name="role" value="Parent" checked />I’m a parent</label>
              <label class="adv-choice"><input type="radio" name="role" value="Student" />I’m a student</label>
            </div>
          </fieldset>
          ${askFormat ? `<div>
            <label for="adv-format" class="${LABEL}">Which option interests you?</label>
            <select id="adv-format" name="format" class="${FIELD}">
              ${FORMATS.map(f => `<option value="${escapeHtml(f.value)}">${escapeHtml(f.title)}</option>`).join("")}
              <option value="Not sure yet" selected>Not sure yet, help us choose</option>
            </select>
          </div>` : `<input type="hidden" name="format" value="1-on-1 Mentorship" />`}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="adv-name" class="${LABEL}">Your name</label>
              <input type="text" id="adv-name" name="name" autocomplete="name" required class="${FIELD}" />
            </div>
            <div>
              <label for="adv-grade" class="${LABEL}">Student’s grade</label>
              <select id="adv-grade" name="grade" class="${FIELD}">
                <option value="">Select</option>
                ${GRADES.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div>
            <label for="adv-email" class="${LABEL}">Email</label>
            <input type="email" id="adv-email" name="email" inputmode="email" autocomplete="email" required placeholder="you@example.com" class="${FIELD}" />
          </div>
          <div>
            <label for="adv-phone" class="${LABEL}">Phone <span class="normal-case tracking-normal font-semibold text-slate-500 dark:text-zinc-400">(optional, for a quicker call)</span></label>
            <input type="tel" id="adv-phone" name="phone" inputmode="tel" autocomplete="tel" class="${FIELD}" />
          </div>
          <div>
            <label for="adv-note" class="${LABEL}">Anything we should know? <span class="normal-case tracking-normal font-semibold text-slate-500 dark:text-zinc-400">(optional)</span></label>
            <textarea id="adv-note" name="note" rows="2" class="${FIELD}"></textarea>
          </div>
          <p data-advisor-error hidden role="alert" class="text-xs font-bold text-danger">Please add your name and a valid email address.</p>
          <div class="adv-cta"><button type="submit" class="w-full ${BTN_PRIMARY}">Send My Request</button></div>
        </form>
        <div data-advisor-done hidden class="text-center py-6 space-y-4">
          <span class="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 flex items-center justify-center">${ICON_CHECK}</span>
          <h3 class="text-2xl font-black font-display text-slate-950 dark:text-white">Thanks, We’ve Got It</h3>
          <p data-advisor-done-line class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed"></p>
          <button type="button" data-advisor-close class="w-full min-h-[50px] rounded-full border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white font-bold text-base">Done</button>
        </div>
      </div>
    </dialog>`;
}

function renderAdvisorScript() {
  return `
  <script>
    (function () {
      var dialog = document.getElementById("advisor-request-dialog");
      if (!dialog) return;
      var form = document.getElementById("advisor-request-form");
      var done = dialog.querySelector("[data-advisor-done]");
      var error = dialog.querySelector("[data-advisor-error]");
      var title = document.getElementById("advisor-dialog-title");
      document.querySelectorAll("[data-open-advisor]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          form.hidden = false; done.hidden = true; error.hidden = true;
          if (btn.dataset.format && form.elements.format.tagName === "SELECT") form.elements.format.value = btn.dataset.format;
          dialog.showModal();
          dialog.querySelector(".adv-body").scrollTop = 0;
          title.focus({ preventScroll: true });
        });
      });
      dialog.querySelectorAll("[data-advisor-close]").forEach(function (b) { b.addEventListener("click", function () { dialog.close(); }); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.elements.name.value.trim();
        var email = form.elements.email.value.trim();
        var ok = name && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
        error.hidden = !!ok;
        if (!ok) return;
        var data = Object.fromEntries(new FormData(form).entries());
        data.page = location.pathname;
        // DEV: send "data" (course, course_key, format, role, name, grade, email, phone, note, page) to the CRM
        // and notify the enrollment team. Show the thank-you only once it is saved.
        console.info("Course request", data);
        dialog.querySelector("[data-advisor-done-line]").textContent =
          "We’ll contact you at " + email + " to talk through " + data.course + " options with you.";
        form.hidden = true; done.hidden = false;
        title.focus({ preventScroll: true });
      });
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
      }
    })();
  </script>`;
}

const ADVISOR_CSS = `
    dialog.adv-dialog {
      padding: 0;
      border: 1px solid rgb(203 213 225 / 0.9);
      border-radius: 1.75rem;
      background: #ffffff;
      color: rgb(15 23 42);
      width: min(94vw, 36rem);
      max-height: min(92dvh, 50rem);
      box-shadow: 0 32px 90px rgb(15 23 42 / 0.35);
    }
    .dark dialog.adv-dialog { border-color: rgb(255 255 255 / 0.14); background: #0b1222; color: #f8fafc; box-shadow: 0 32px 90px rgb(0 0 0 / 0.75); }
    dialog.adv-dialog[open] { display: flex; flex-direction: column; }
    dialog.adv-dialog::backdrop { background: rgb(6 11 23 / 0.72); backdrop-filter: blur(8px); }
    .adv-dialog [hidden] { display: none !important; }
    .adv-field {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      font-size: max(1rem, 1em);
      min-block-size: 3rem;
      padding: 0 1rem;
      border-radius: 0.75rem;
      border: 1px solid rgb(203 213 225);
      background: #ffffff;
      color: rgb(15 23 42);
    }
    textarea.adv-field { padding: 0.75rem 1rem; min-block-size: 4.5rem; resize: vertical; }
    .dark .adv-field { border-color: rgb(255 255 255 / 0.15); background: #060b17; color: #f8fafc; }
    .adv-field:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .adv-choice {
      display: flex; align-items: center; justify-content: center; gap: 0.5rem;
      min-block-size: 2.75rem; padding: 0 0.75rem; border-radius: 0.75rem; cursor: pointer;
      border: 2px solid rgb(203 213 225 / 0.9); background: rgb(248 250 252);
      font-size: 0.875rem; font-weight: 700; color: rgb(15 23 42);
    }
    .dark .adv-choice { border-color: rgb(255 255 255 / 0.12); background: #060b17; color: #fff; }
    .adv-choice:has(> input:checked) { border-color: rgb(var(--color-brand)); background: rgb(var(--color-brand) / 0.08); }
    .adv-choice:has(> input:focus-visible) { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .adv-choice input { accent-color: rgb(var(--color-brand)); }
    .adv-cta { position: sticky; bottom: 0; z-index: 1; margin-inline: -1.5rem; padding: 0.75rem 1.5rem 0; background: #ffffff; }
    .dark .adv-cta { background: #0b1222; }
    @media (max-width: 639px) {
      dialog.adv-dialog { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; border: 0; border-radius: 0; }
      .adv-dialog .adv-body { flex: 1; }
      .adv-cta { margin-inline: -1.25rem; padding: 0.75rem 1.25rem calc(0.75rem + env(safe-area-inset-bottom)); box-shadow: 0 -10px 18px -12px rgb(15 23 42 / 0.25); }
    }
    .adv-faq summary { list-style: none; cursor: pointer; }
    .adv-faq summary::-webkit-details-marker { display: none; }
    .adv-faq[open] .adv-faq-icon { transform: rotate(45deg); }
`;

function breadcrumbHtml(prefix, items) {
  return [
    `<a href="${prefix}index.html" class="hover:text-brand transition-colors">Home</a>`,
    ...items.map(([label, href], i) =>
      i === items.length - 1
        ? `<span class="text-slate-900 dark:text-white font-bold" aria-current="page">${escapeHtml(label)}</span>`
        : `<a href="${prefix}${href}" class="hover:text-brand transition-colors">${escapeHtml(label)}</a>`
    )
  ].join(` <span aria-hidden="true" class="text-slate-400">/</span> `);
}

function advisorButton(label, cls, format = "") {
  return `<button type="button" data-open-advisor${format ? ` data-format="${escapeHtml(format)}"` : ""} class="${cls}"><span>${label}</span>${ICON_ARROW}</button>`;
}

export function renderAdvisorCoursePage(path) {
  const course = ADVISOR_BY_PATH.get(path);
  const track = COURSE_TRACKS[course.track];
  const prefix = "../";
  const crumbs = [["Programs", "programs/index.html"], [track.label, track.overviewPath], [course.name, course.path]];
  const subtitle = sentence(course.subtitle);

  const bodyHtml = `
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-5xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">${breadcrumbHtml(prefix, crumbs)}</nav>
        <span class="mt-8 inline-flex items-center px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display">${escapeHtml(track.label)}</span>
        <h1 class="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.06] text-slate-950 dark:text-white">${escapeHtml(course.h1)}</h1>
        <p class="mt-5 text-lg sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed max-w-3xl">${escapeHtml(subtitle)}</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          ${advisorButton(`Talk to Our Team About ${escapeHtml(course.name)}`, BTN_PRIMARY)}
          <a href="#ways-to-learn" class="${BTN_SECONDARY}">See the 3 Ways to Learn</a>
        </div>
        <p class="mt-4 text-sm text-slate-500 dark:text-zinc-400">Enrolling now through our team. Tell us about your student and we’ll contact you about schedules and pricing.</p>
      </div>
    </section>

    <section aria-labelledby="adv-cover-heading" class="surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-5xl mx-auto px-6">
        <h2 id="adv-cover-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">What We Cover</h2>
        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-7">
            <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">The Material</p>
            <p class="mt-3 text-base text-slate-700 dark:text-zinc-300 leading-relaxed">${escapeHtml(sentence(course.units))}</p>
          </div>
          <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-7">
            <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">The Exam</p>
            <p class="mt-3 text-base text-slate-700 dark:text-zinc-300 leading-relaxed">${escapeHtml(sentence(course.focus))}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="ways-to-learn" aria-labelledby="adv-ways-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 scroll-mt-24">
      <div class="max-w-5xl mx-auto px-6">
        <h2 id="adv-ways-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">3 Ways to Learn ${escapeHtml(course.name)}</h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-2xl">Not sure which fits? Ask us and we’ll help you choose.</p>
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          ${FORMATS.map(f => `
          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 flex flex-col">
            <span class="w-12 h-12 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white inline-flex items-center justify-center" aria-hidden="true"><svg class="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${f.icon}</svg></span>
            <h3 class="mt-5 text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(f.title)}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed flex-1">${escapeHtml(f.text)}</p>
            ${advisorButton("Ask About This Option", "mt-5 self-start min-h-[44px] text-sm font-bold text-brand inline-flex items-center gap-1.5 hover:underline", f.value)}
          </article>`).join("")}
        </div>
      </div>
    </section>

    <section aria-labelledby="adv-steps-heading" class="surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-5xl mx-auto px-6">
        <h2 id="adv-steps-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">How Enrollment Works</h2>
        <ol class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          ${STEPS.map(([t, d], i) => `
          <li class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6">
            <span class="text-sm font-black font-display text-brand tabular-nums">0${i + 1}</span>
            <h3 class="mt-2 text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(t)}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(d)}</p>
          </li>`).join("")}
        </ol>
      </div>
    </section>

    <section aria-labelledby="adv-faq-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-3xl mx-auto px-6">
        <h2 id="adv-faq-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">Questions Parents Ask</h2>
        <div class="mt-8 space-y-3">
          ${faqs(course).map(([q, a]) => `
          <details class="adv-faq rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900">
            <summary class="flex items-center justify-between gap-4 px-5 py-4 font-bold text-slate-950 dark:text-white">${escapeHtml(q)}<span class="adv-faq-icon text-brand text-2xl leading-none transition-transform" aria-hidden="true">+</span></summary>
            <p class="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(a)}</p>
          </details>`).join("")}
        </div>
      </div>
    </section>

    <section class="surface-full-bleed section-space-major">
      <div class="max-w-3xl mx-auto px-6 text-center">
        <h2 class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">Ready to Talk About ${escapeHtml(course.name)}?</h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300">Send a short request and our team will reach out.</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          ${advisorButton("Talk to Our Team", BTN_PRIMARY)}
          <a href="${prefix}results.html" class="${BTN_SECONDARY}">See Student Results</a>
        </div>
      </div>
    </section>
    ${renderAdvisorDialog(course)}`;

  return renderSharedShell({
    prefix,
    title: course.h1,
    description: subtitle,
    canonicalPath: course.path,
    noindex: coursePagePhase(course.path) > 1,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(course.path, ["Programs", track.label, course.name])] },
    extraHeadCss: ADVISOR_CSS,
    bodyHtml,
    extraBodyScripts: renderAdvisorScript()
  });
}

export function renderTrackOverviewPage(path, pageByPath = new Map()) {
  const trackId = OVERVIEW_BY_PATH.get(path);
  const track = COURSE_TRACKS[trackId];
  const prefix = "../";
  const courses = [
    ...ALL_COURSES.filter(c => c.track === trackId),
    ...ONE_ON_ONE_SERVICES.filter(c => c.track === trackId).map(c => ({ ...c, subtitle: pageByPath.get(c.path)?.subtitle || "" }))
  ];
  const groups = new Map();
  for (const c of courses) {
    if (!groups.has(c.group)) groups.set(c.group, []);
    groups.get(c.group).push(c);
  }
  const showGroups = groups.size > 1;

  const bodyHtml = `
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-6xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">${breadcrumbHtml(prefix, [["Programs", "programs/index.html"], [track.label, path]])}</nav>
        <h1 class="mt-8 text-4xl sm:text-5xl font-black font-display tracking-tight leading-[1.06] text-slate-950 dark:text-white">${escapeHtml(track.overviewTitle)}</h1>
        <p class="mt-4 text-lg text-slate-600 dark:text-zinc-300 max-w-2xl">${escapeHtml(track.overviewIntro)}</p>
      </div>
    </section>
    <section class="surface-full-bleed section-space-major">
      <div class="max-w-6xl mx-auto px-6 space-y-12">
        ${[...groups.entries()].map(([group, list]) => `
        <div>
          ${showGroups ? `<h2 class="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display mb-4">${escapeHtml(noDash(group).replace(/^AP Prep, /, ""))}</h2>` : ""}
          <ul role="list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${list.map(c => `
            <li${coursePagePhase(c.path) > 1 ? ` data-phase="${coursePagePhase(c.path)}"` : ""}>
              <a href="${prefix}${c.path}" class="group h-full flex flex-col rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 hover:border-indigo-400 dark:hover:border-indigo-400/50 transition-colors">
                <span class="flex items-center justify-between gap-2"><span class="text-lg font-black font-display text-slate-950 dark:text-white group-hover:text-brand transition-colors">${escapeHtml(c.name)}</span><span class="text-slate-400 group-hover:text-brand transition-colors">${ICON_ARROW}</span></span>
                <span class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed line-clamp-3">${escapeHtml(sentence(c.subtitle))}</span>
                ${FULL_COURSES.has(c.key) ? `<span class="mt-3 self-start px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300 text-xs font-bold">Enroll Online</span>` : ""}
              </a>
            </li>`).join("")}
          </ul>
        </div>`).join("")}
      </div>
    </section>`;

  return renderSharedShell({
    prefix,
    title: track.overviewTitle,
    description: track.overviewIntro,
    canonicalPath: path,
    noindex: coursePagePhase(path) > 1,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(path, ["Programs", track.label])] },
    bodyHtml
  });
}

const SERVICE_FAQS = [
  ["How do we get started?", "Send the short form on this page. Someone from our team will contact you to learn about your student’s goals and explain how we’d work together."],
  ["How much does it cost?", "It depends on how much support your student needs. We’ll go over pricing with you before anything is booked."],
  ["How often are sessions?", "It depends on your student’s goals and calendar. We’ll suggest a schedule on the call, and you can adjust it as things change."]
];

/** 1-on-1 only programs (tutoring, research, admissions): same request flow, no format question. */
export function renderOneOnOneServicePage(page) {
  const service = SERVICE_BY_PATH.get(page.path);
  const track = COURSE_TRACKS[service.track];
  const prefix = "../";
  const h1 = noDash(page.title);
  const subtitle = sentence(page.subtitle);
  const crumbs = [["Programs", "programs/index.html"], [track.label, track.overviewPath], [service.name, service.path]];
  const course = { ...service, shortName: service.name };

  const bodyHtml = `
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-5xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">${breadcrumbHtml(prefix, crumbs)}</nav>
        <span class="mt-8 inline-flex items-center px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display">1-on-1 Mentorship</span>
        <h1 class="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.06] text-slate-950 dark:text-white">${escapeHtml(h1)}</h1>
        <p class="mt-5 text-lg sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed max-w-3xl">${escapeHtml(subtitle)}</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          ${advisorButton("Talk to Our Team", BTN_PRIMARY)}
          <a href="#what-we-help-with" class="${BTN_SECONDARY}">What We Help With</a>
        </div>
        <p class="mt-4 text-sm text-slate-500 dark:text-zinc-400">Enrolling now through our team. Tell us about your student and we’ll contact you about schedules and pricing.</p>
      </div>
    </section>

    <section id="what-we-help-with" aria-labelledby="adv-help-heading" class="surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 scroll-mt-24">
      <div class="max-w-5xl mx-auto px-6">
        <h2 id="adv-help-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">What We Help With</h2>
        <ul role="list" class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          ${page.planned.map(point => `
          <li class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 flex items-start gap-3">
            <span class="mt-0.5 text-emerald-600 dark:text-emerald-300 shrink-0"><svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>
            <span class="text-sm sm:text-base text-slate-700 dark:text-zinc-300 leading-relaxed">${escapeHtml(sentence(point))}</span>
          </li>`).join("")}
        </ul>
      </div>
    </section>

    <section aria-labelledby="adv-steps-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-5xl mx-auto px-6">
        <h2 id="adv-steps-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">How Enrollment Works</h2>
        <ol class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          ${[
            ["Tell us about your student", "Send the short form with your student’s grade and what they need help with."],
            ["Talk with our team", "We’ll reach out to learn about their goals and walk you through schedules and pricing."],
            ["Get started", "Your student begins 1-on-1 sessions on a schedule that fits."]
          ].map(([t, d], i) => `
          <li class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6">
            <span class="text-sm font-black font-display text-brand tabular-nums">0${i + 1}</span>
            <h3 class="mt-2 text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(t)}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(d)}</p>
          </li>`).join("")}
        </ol>
      </div>
    </section>

    <section aria-labelledby="adv-faq-heading" class="surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-3xl mx-auto px-6">
        <h2 id="adv-faq-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">Questions Parents Ask</h2>
        <div class="mt-8 space-y-3">
          ${SERVICE_FAQS.map(([q, a]) => `
          <details class="adv-faq rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900">
            <summary class="flex items-center justify-between gap-4 px-5 py-4 font-bold text-slate-950 dark:text-white">${escapeHtml(q)}<span class="adv-faq-icon text-brand text-2xl leading-none transition-transform" aria-hidden="true">+</span></summary>
            <p class="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(a)}</p>
          </details>`).join("")}
        </div>
      </div>
    </section>

    <section class="surface-mist surface-full-bleed section-space-major">
      <div class="max-w-3xl mx-auto px-6 text-center">
        <h2 class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">Ready to Talk About ${escapeHtml(service.name)}?</h2>
        <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300">Send a short request and our team will reach out.</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          ${advisorButton("Talk to Our Team", BTN_PRIMARY)}
          <a href="${prefix}results.html" class="${BTN_SECONDARY}">See Student Results</a>
        </div>
      </div>
    </section>
    ${renderAdvisorDialog(course, { askFormat: false })}`;

  return renderSharedShell({
    prefix,
    title: h1,
    description: subtitle,
    canonicalPath: page.path,
    noindex: coursePagePhase(page.path) > 1,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(page.path, ["Programs", track.label, service.name])] },
    extraHeadCss: ADVISOR_CSS,
    bodyHtml,
    extraBodyScripts: renderAdvisorScript()
  });
}
