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
import {
  FULL_COURSES, COURSE_TRACKS, ONE_ON_ONE_SERVICES, SERVICE_BY_PATH, isOneOnOneServicePath, coursePagePhase,
  noDash, sentence, ALL_COURSES, ADVISOR_COURSES, ADVISOR_BY_PATH, OVERVIEW_BY_PATH, isAdvisorCoursePath, isTrackOverviewPath
} from "./courses.mjs";
export {
  FULL_COURSES, COURSE_TRACKS, ONE_ON_ONE_SERVICES, isOneOnOneServicePath, coursePagePhase,
  ALL_COURSES, ADVISOR_COURSES, isAdvisorCoursePath, isTrackOverviewPath
};

const ICON_ARROW = `<svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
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

const ADVISOR_CSS = `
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

// Opens the site-wide booking flow; the page presets its course (see renderSharedShell consult).
function advisorButton(label, cls, format = "") {
  return `<button type="button" data-open-consultation${format ? ` data-format="${escapeHtml(format)}"` : ""} class="${cls}"><span>${label}</span>${ICON_ARROW}</button>`;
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
`;

  return renderSharedShell({
    prefix,
    title: course.h1,
    description: subtitle,
    canonicalPath: course.path,
    noindex: coursePagePhase(course.path) > 1,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(course.path, ["Programs", track.label, course.name])] },
    extraHeadCss: ADVISOR_CSS,
    bodyHtml,
    consult: { course: course.key }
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
`;

  return renderSharedShell({
    prefix,
    title: h1,
    description: subtitle,
    canonicalPath: page.path,
    noindex: coursePagePhase(page.path) > 1,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(page.path, ["Programs", track.label, service.name])] },
    extraHeadCss: ADVISOR_CSS,
    bodyHtml,
    consult: { course: service.key }
  });
}
