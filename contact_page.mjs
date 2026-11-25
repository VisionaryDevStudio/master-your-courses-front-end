import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { CONTACT_DETAILS, buildContactPageGraph } from "./seo_schemas.mjs";

/**
 * Optional JSON form endpoint (e.g. Web3Forms, Formspree, or custom backend URL).
 * Leave empty ("") while static to use the instant formatted confirmation + 1-click Gmail / Mail / Copy flow;
 * set to an HTTPS URL to submit directly via fetch() with AbortSignal.timeout(10000).
 */
export const CONTACT_FORM_ENDPOINT = "";

export const CONTACT_FAQS = [
  {
    question: "Do students need to live in Calgary to study with Master Your Courses?",
    answer:
      "Not at all. While our headquarters is in downtown Calgary, all 1-on-1 mentorship, live group cohorts, and on-demand practice courses take place online for students across the United States, Canada, and internationally."
  },
  {
    question: "Should I send a message here or book an Academic Consultation?",
    answer:
      "If you are mapping out upcoming courses, target exam scores, and the right learning format for your child, booking an Academic Consultation is the most direct starting point. For quick questions, current-family assistance, scheduling updates, or school partnerships, send a note through the form on this page, email info@masteryourcourses.com, or call 1 (888) 555-0199."
  },
  {
    question: "How quickly does your academic support team respond?",
    answer:
      "We reply to new family and school inquiries within one business day. Enrolled students and parents receive priority same-day support Monday through Saturday."
  },
  {
    question: "Can we visit the Calgary office in person?",
    answer:
      "Yes, in-person visits to our office (Suite 3016, Canada Trust Centre) are available by prior appointment. Please email info@masteryourcourses.com or call 1 (888) 555-0199 ahead of time so our team can confirm a time and welcome you at reception."
  }
];

export function renderContactPage() {
  const title = "Contact Us";
  const description =
    "Contact Master Your Courses at info@masteryourcourses.com, call toll-free at 1 (888) 555-0199, send our academic team a message, or view our Calgary office at Suite 3016, 3000-421 7th Avenue SW, Calgary, AB T2P 4K9.";

  const jsonLd = buildContactPageGraph({
    routePath: "contact.html",
    breadcrumb: ["Contact Us"],
    title: "Contact & Family Support",
    description,
    faqs: CONTACT_FAQS
  });

  const extraHeadCss = `
    .contact-control {
      font: inherit;
      font-size: max(1rem, 1em);
      min-block-size: 3rem;
      box-sizing: border-box;
    }
    textarea.contact-control {
      min-block-size: 8.5rem;
      line-height: 1.55;
    }
    @media (pointer: coarse) {
      .contact-control {
        min-block-size: 3.25rem;
      }
      textarea.contact-control {
        min-block-size: 9rem;
      }
    }

    /* Native select chevron without breaking semantics */
    select.contact-control {
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 0.95rem center;
      padding-inline-end: 2.75rem;
    }
    .dark select.contact-control {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    }

    /* Accessible radio cards for role selection (2-5 mutually exclusive choices) */
    .contact-role-option {
      position: relative;
    }
    .contact-role-radio {
      position: absolute;
      inset: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      pointer-events: none;
      margin: 0;
    }
    .contact-role-label {
      cursor: pointer;
      user-select: none;
      min-block-size: 3rem;
      border: 1.5px solid rgb(203 213 225 / 0.95);
      background: rgb(248 250 252 / 0.85);
      transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
    }
    .dark .contact-role-label {
      border-color: rgb(148 163 184 / 0.2);
      background: #070d1b;
    }
    .contact-role-label:hover {
      border-color: rgb(99 102 241 / 0.5);
    }
    .contact-role-dot {
      width: 1.125rem;
      height: 1.125rem;
      border-radius: 9999px;
      border: 1.5px solid rgb(100 116 139 / 0.55);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background-color 150ms ease, border-color 150ms ease;
    }
    .contact-role-dot svg {
      opacity: 0;
      transform: scale(0.75);
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .contact-role-radio:checked + .contact-role-label {
      border-color: #4f46e5;
      background: rgb(99 102 241 / 0.08);
      box-shadow: 0 4px 14px -4px rgb(79 70 229 / 0.18);
    }
    .dark .contact-role-radio:checked + .contact-role-label {
      border-color: #818cf8;
      background: rgb(99 102 241 / 0.16);
      box-shadow: 0 6px 18px -4px rgb(0 0 0 / 0.45);
    }
    .contact-role-radio:checked + .contact-role-label .contact-role-dot {
      background-color: #4f46e5;
      border-color: #4f46e5;
      color: #ffffff;
    }
    .dark .contact-role-radio:checked + .contact-role-label .contact-role-dot {
      background-color: #6366f1;
      border-color: #6366f1;
    }
    .contact-role-radio:checked + .contact-role-label .contact-role-dot svg {
      opacity: 1;
      transform: scale(1);
    }
    .contact-role-radio:focus-visible + .contact-role-label {
      outline: 2px solid #4f46e5;
      outline-offset: 2px;
    }

    /* Deferred validation (:user-invalid + .user-invalid-fallback for untouched-submit & fallback browsers) */
    .contact-field .error-msg {
      display: none;
    }
    .contact-field :is(:user-invalid, .user-invalid-fallback) {
      border-color: #dc2626 !important;
      background-color: rgb(239 68 68 / 0.05);
    }
    .dark .contact-field :is(:user-invalid, .user-invalid-fallback) {
      border-color: #f87171 !important;
      background-color: rgb(239 68 68 / 0.09);
    }
    .contact-field :is(:user-valid, .user-valid-fallback):not([type="tel"]) {
      border-color: rgb(16 185 129 / 0.55);
    }
    .contact-field:has(:is(:user-invalid, .user-invalid-fallback)) .error-msg {
      display: flex;
    }

    /* Calibrated dark-mode cartographic treatment so the embedded Google Map doesn't glare in dark mode,
       while preserving blue water and green parks via hue-rotate(180deg) and allowing 1-click light-map override */
    html.dark .office-map-stage:not([data-map-light="true"]) .office-map-iframe {
      filter: invert(0.92) hue-rotate(180deg) saturate(0.86) contrast(0.96);
    }
    @media (prefers-reduced-motion: no-preference) {
      .office-map-iframe {
        transition: filter 200ms ease;
      }
    }

    /* Ensure hidden panels override Tailwind CDN display utilities */
    #contact-confirmation-panel[hidden],
    #contact-inquiry-form[hidden],
    #contact-submit-error[hidden],
    #contact-direct-delivery-actions[hidden] {
      display: none !important;
    }

    /* Balanced headings and orphan-free paragraphs */
    #main-heading,
    main section h2,
    main section h3 {
      text-wrap: balance;
    }
    main section p,
    main section dd {
      text-wrap: pretty;
    }

    /* Dark inputs: a navy well a step below the card, with a clear focus surface */
    .dark .contact-control:focus-visible {
      background-color: #0a1324;
    }

    /* Desktop: keep the consultation + hours rail in view while the visitor fills the form */
    @media (min-width: 1024px) and (min-height: 1200px) {
      .contact-rail {
        position: sticky;
        top: 6.5rem;
      }
    }

    /* Internal release controls are not part of the public contact experience. */
    #phase-switcher-dock {
      display: none !important;
    }

    /* FAQ disclosures */
    .contact-faq-item summary {
      list-style: none;
    }
    .contact-faq-item summary::-webkit-details-marker {
      display: none;
    }
    .contact-faq-item[open] .contact-faq-chevron {
      transform: rotate(180deg);
    }
  `;

  const bodyHtml = `
    <!-- Contact Hero & Direct Channels -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
          <a href="./index.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</a>
          <span aria-hidden="true" class="text-slate-400">/</span>
          <span class="text-slate-900 dark:text-white font-bold" aria-current="page">Contact Us</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
        <div class="lg:col-span-6 xl:col-span-7">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-5">
            <span class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Academic Support &amp; Family Desk
          </span>

          <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl lg:text-[3.45rem] font-black font-display tracking-tight leading-[1.08] text-slate-950 dark:text-white">
            Get in Touch With Our Academic Team
          </h1>

          <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
            Have a question about <span class="phase-only-1">our AP courses</span><span data-phase="2">our AP, SAT/ACT, Olympiad, MCAT/DAT, or 1-on-1 programs</span>, scheduling, or support for an enrolled student? Send us a message below, email our desk directly, or give us a call.
          </p>
        </div>

        <!-- Desktop: human availability panel balancing the hero -->
        <aside aria-label="Who replies and when" class="hidden lg:block lg:col-span-6 xl:col-span-5">
          <div class="rounded-[1.75rem] border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#0b1222] p-7 shadow-xl shadow-indigo-500/5 dark:shadow-black/30 backdrop-blur">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex -space-x-2.5 shrink-0">
                <img src="./mentors/zoey.png" alt="Zoey, AP Biology specialist" width="44" height="44" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]" />
                <img src="./mentors/Dr.piri.jpg" alt="Dr. Hossein Piri, Mathematics and AI mentor" width="44" height="44" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]" />
                <img src="./mentors/sherri.png" alt="Dr. Sherri Sadr, Pre-Health science mentor" width="44" height="44" class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]" />
              </div>
              <span data-calgary-live class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-bold text-slate-700 dark:text-zinc-300 tabular-nums whitespace-nowrap">
                <span data-live-dot class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
                <span data-live-text>Mon&ndash;Sat</span>
              </span>
            </div>
            <p class="mt-5 text-lg font-black font-display tracking-tight text-slate-950 dark:text-white">Real Educators &amp; Advisors Reply</p>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">Every message is read by our academic coordinators, never a call center.</p>
            <dl class="mt-5 grid grid-cols-3 gap-3 text-center">
              <div class="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 px-2 py-3">
                <dt class="text-xs font-semibold text-slate-500 dark:text-zinc-400">New inquiries</dt>
                <dd class="mt-1 text-sm font-black font-display text-slate-950 dark:text-white">1 business day</dd>
              </div>
              <div class="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 px-2 py-3">
                <dt class="text-xs font-semibold text-slate-500 dark:text-zinc-400">Enrolled families</dt>
                <dd class="mt-1 text-sm font-black font-display text-emerald-700 dark:text-emerald-400">Same day</dd>
              </div>
              <div class="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 px-2 py-3">
                <dt class="text-xs font-semibold text-slate-500 dark:text-zinc-400">Open</dt>
                <dd class="mt-1 text-sm font-black font-display text-slate-950 dark:text-white">Mon&ndash;Sat</dd>
              </div>
            </dl>
            <a href="#contact-form-section" class="mt-5 min-h-[46px] w-full px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black font-display inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
              <span>Send Us a Message</span>
              <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </aside>
        </div>

        <!-- 3 Direct Channel Cards -->
        <div class="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <!-- Card 1: Email -->
          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0b1222] p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4 lg:max-xl:flex-col lg:max-xl:items-start">
                <span class="w-11 h-11 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-display">
                  Replies Within 1 Business Day
                </span>
              </div>
              <h2 class="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Email Our Team</h2>
              <a
                href="mailto:${escapeHtml(CONTACT_DETAILS.email)}"
                class="mt-1.5 inline-block text-lg md:text-[1.05rem] xl:text-[1.15rem] font-black font-display text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                ${escapeHtml(CONTACT_DETAILS.email)}
              </a>
              <p class="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                For program questions, current-family support, syllabus matching, or school partnerships.
              </p>
            </div>
            <div class="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <a
                href="mailto:${escapeHtml(CONTACT_DETAILS.email)}"
                class="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Write an email</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <button
                type="button"
                data-copy-text="${escapeHtml(CONTACT_DETAILS.email)}"
                aria-label="Copy email address info@masteryourcourses.com"
                class="min-h-[36px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-zinc-300 transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span data-copy-button-text>Copy</span>
              </button>
            </div>
          </article>

          <!-- Card 2: Toll-Free Phone -->
          <article class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0b1222] p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4 lg:max-xl:flex-col lg:max-xl:items-start">
                <span class="w-11 h-11 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-display">
                  U.S. &amp; Canada Toll-Free
                </span>
              </div>
              <h2 class="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Call Family Support</h2>
              <a
                href="${escapeHtml(CONTACT_DETAILS.phoneHref)}"
                class="mt-1.5 inline-block text-lg sm:text-[1.25rem] font-black font-display tabular-nums text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                ${escapeHtml(CONTACT_DETAILS.phoneDisplay)}
              </a>
              <p class="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Mon–Fri 9:00 AM – 7:00 PM MT &bull; Sat 10:00 AM – 4:00 PM MT.
              </p>
            </div>
            <div class="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <a
                href="${escapeHtml(CONTACT_DETAILS.phoneHref)}"
                class="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Call toll-free line</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <button
                type="button"
                data-copy-text="${escapeHtml(CONTACT_DETAILS.phoneDisplay)}"
                aria-label="Copy toll-free phone number ${escapeHtml(CONTACT_DETAILS.phoneDisplay)}"
                class="min-h-[36px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-zinc-300 transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span data-copy-button-text>Copy</span>
              </button>
            </div>
          </article>

          <!-- Card 3: Calgary Headquarters -->
          <article class="md:col-span-2 lg:col-span-1 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0b1222] p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4 lg:max-xl:flex-col lg:max-xl:items-start">
                <span class="w-11 h-11 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap bg-slate-500/10 text-slate-700 dark:text-zinc-300 font-display">
                  Suite 3016 &bull; Downtown
                </span>
              </div>
              <h2 class="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Calgary Office</h2>
              <p class="mt-1.5 text-base sm:text-lg font-black font-display text-slate-950 dark:text-white leading-snug">
                Suite 3016, <span class="whitespace-nowrap">3000-421 7th Avenue SW</span>
              </p>
              <p class="mt-1 text-sm font-semibold text-slate-700 dark:text-zinc-300">Canada Trust Centre</p>
              <p class="text-sm text-slate-500 dark:text-zinc-400">Calgary, AB T2P 4K9</p>
            </div>
            <div class="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <a
                href="#calgary-office-map"
                class="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>View office map &amp; directions</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <span class="text-[13px] font-medium text-slate-500 dark:text-zinc-400 whitespace-nowrap">By appointment</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Contact Form & Routing Rail -->
    <section id="contact-form-section" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <!-- Left Column: Accessible Contact Form -->
          <div class="lg:col-span-7 rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] p-6 sm:p-9 lg:p-10 shadow-xl">
            <div class="pb-6 mb-7 border-b border-slate-200/80 dark:border-white/10">
              <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-display">Send a Message</span>
              <h2 id="contact-form-heading" class="mt-1 text-2xl sm:text-3xl font-black font-display tracking-tight text-slate-950 dark:text-white">
                Write to Our Academic Team
              </h2>
              <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
                Tell us a little about how we can help and the right advisor or support coordinator will get back to you within one business day. Fields marked with <span class="text-rose-600 dark:text-rose-400 font-bold">*</span> are required.
              </p>
            </div>

            <form
              id="contact-inquiry-form"
              aria-labelledby="contact-form-heading"
              action="contact.html"
              method="POST"
              data-endpoint="${escapeHtml(CONTACT_FORM_ENDPOINT)}"
              class="space-y-6"
              novalidate
            >
              <!-- Anti-spam honeypot hidden from keyboard and assistive technology -->
              <div aria-hidden="true" class="visually-hidden">
                <label for="contact-company-website">Leave this field blank</label>
                <input type="text" id="contact-company-website" name="company_website" tabindex="-1" autocomplete="off" />
              </div>

              <!-- 1. Role radio group (4 mutually exclusive choices) -->
              <fieldset class="space-y-2.5">
                <legend class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Who is reaching out? <span aria-hidden="true" class="text-rose-600 dark:text-rose-400">*</span>
                </legend>
                <div class="grid grid-cols-2 gap-2 sm:gap-2.5 pt-0.5">
                  <div class="contact-role-option">
                    <input type="radio" id="contact-role-parent" name="sender_role" value="Parent / Guardian" class="contact-role-radio" checked required />
                    <label for="contact-role-parent" class="contact-role-label h-full rounded-2xl px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3">
                      <span class="contact-role-dot" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-[13px] sm:text-sm leading-tight font-bold text-slate-900 dark:text-white"><span class="sm:hidden">Parent</span><span class="hidden sm:inline">Parent / Guardian</span></span>
                    </label>
                  </div>

                  <div class="contact-role-option">
                    <input type="radio" id="contact-role-student" name="sender_role" value="Student" class="contact-role-radio" required />
                    <label for="contact-role-student" class="contact-role-label h-full rounded-2xl px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3">
                      <span class="contact-role-dot" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-[13px] sm:text-sm leading-tight font-bold text-slate-900 dark:text-white">Student</span>
                    </label>
                  </div>

                  <div class="contact-role-option">
                    <input type="radio" id="contact-role-enrolled" name="sender_role" value="Enrolled Family" class="contact-role-radio" required />
                    <label for="contact-role-enrolled" class="contact-role-label h-full rounded-2xl px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3">
                      <span class="contact-role-dot" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-[13px] sm:text-sm leading-tight font-bold text-slate-900 dark:text-white"><span class="sm:hidden">Enrolled</span><span class="hidden sm:inline">Enrolled Family</span></span>
                    </label>
                  </div>

                  <div class="contact-role-option">
                    <input type="radio" id="contact-role-school" name="sender_role" value="School / Educator" class="contact-role-radio" required />
                    <label for="contact-role-school" class="contact-role-label h-full rounded-2xl px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3">
                      <span class="contact-role-dot" aria-hidden="true">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      <span class="text-[13px] sm:text-sm leading-tight font-bold text-slate-900 dark:text-white"><span class="sm:hidden">School</span><span class="hidden sm:inline">School / Educator</span></span>
                    </label>
                  </div>
                </div>
              </fieldset>

              <!-- 2. Full Name -->
              <div class="contact-field flex flex-col gap-1.5">
                <label for="contact-name" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Full Name <span aria-hidden="true" class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="full_name"
                  autocomplete="name"
                  enterkeyhint="next"
                  maxlength="100"
                  required
                  data-error="contact-name-error"
                  class="contact-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-[#060b17] px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                <p id="contact-name-error" class="error-msg items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                  <span role="img" aria-label="Error">&#9888;</span>
                  <span>Please enter your full name so we know how to address our reply.</span>
                </p>
              </div>

              <!-- 3. Email & Optional Phone -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="contact-field flex flex-col gap-1.5">
                  <label for="contact-email" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Email Address <span aria-hidden="true" class="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <span id="contact-email-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Format: name@example.com</span>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    inputmode="email"
                    autocomplete="email"
                    autocorrect="off"
                    autocapitalize="none"
                    spellcheck="false"
                    enterkeyhint="next"
                    required
                    aria-describedby="contact-email-hint"
                    data-error="contact-email-error"
                    class="contact-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-[#060b17] px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                  <p id="contact-email-error" class="error-msg items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                    <span role="img" aria-label="Error">&#9888;</span>
                    <span>Enter a valid email address in the format name@example.com.</span>
                  </p>
                </div>

                <div class="contact-field flex flex-col gap-1.5">
                  <label for="contact-phone" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                    Phone Number <span class="font-medium text-slate-500 dark:text-zinc-400">(Optional)</span>
                  </label>
                  <span id="contact-phone-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Only if you prefer a callback.</span>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    inputmode="tel"
                    autocomplete="tel"
                    enterkeyhint="next"
                    maxlength="30"
                    aria-describedby="contact-phone-hint"
                    class="contact-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-[#060b17] px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                </div>
              </div>

              <!-- 4. Topic (6+ options -> native select) -->
              <div class="contact-field flex flex-col gap-1.5">
                <label for="contact-topic" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  How Can We Help? <span aria-hidden="true" class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  required
                  data-error="contact-topic-error"
                  class="contact-control w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-[#060b17] px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <option value="">Choose a topic...</option>
                  <option value="Program Questions & Course Fit">Program Questions &amp; Course Fit</option>
                  <option value="1-on-1 Mentorship or Live Group Cohorts">1-on-1 Mentorship or Live Group Cohorts</option>
                  <option value="On-Demand Practice Courses & Textbooks">On-Demand Practice Courses &amp; Textbooks</option>
                  <option value="Current Student / Enrolled Family Support">Current Student / Enrolled Family Support</option>
                  <option value="Scheduling, Billing, or Account Help">Scheduling, Billing, or Account Help</option>
                  <option value="School, Club, or District Partnership">School, Club, or District Partnership</option>
                  <option value="General Question">General Question</option>
                </select>
                <p id="contact-topic-error" class="error-msg items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                  <span role="img" aria-label="Error">&#9888;</span>
                  <span>Please choose a topic so we can route your message to the right team.</span>
                </p>
              </div>

              <!-- 5. Message -->
              <div class="contact-field flex flex-col gap-1.5">
                <label for="contact-message" class="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                  Your Message <span aria-hidden="true" class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <span id="contact-message-hint" class="text-[13px] text-slate-500 dark:text-zinc-400">Share your child’s grade, course or target exam, and any timeline details that would be helpful.</span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  minlength="10"
                  maxlength="2000"
                  required
                  aria-describedby="contact-message-hint"
                  data-error="contact-message-error"
                  class="contact-control resize-y w-full rounded-xl border border-slate-300 dark:border-slate-400/25 bg-slate-50/70 dark:bg-[#060b17] px-4 py-3 text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                ></textarea>
                <p id="contact-message-error" class="error-msg items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                  <span role="img" aria-label="Error">&#9888;</span>
                  <span>Please write a short message (at least 10 characters) describing how we can help.</span>
                </p>
              </div>

              <p id="contact-submit-error" hidden class="hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300"></p>

              <div class="pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-3.5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p class="text-[13px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                    Prefer direct email? Write to <a href="mailto:${escapeHtml(CONTACT_DETAILS.email)}" class="font-bold text-slate-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 underline underline-offset-2">${escapeHtml(CONTACT_DETAILS.email)}</a>
                  </p>
                  <button
                    type="submit"
                    id="contact-submit-button"
                    class="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-black font-display text-sm sm:text-base shadow-lg transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                  >
                    <span id="contact-submit-label">Send Message</span>
                    <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </button>
                </div>

                <!-- Calm privacy & no-call-center reassurance -->
                <p class="flex items-start sm:items-center gap-2 text-[13px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                  <svg aria-hidden="true" class="lucide w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                  <span>Read directly by our academic coordinators, never a call center. Your family’s contact information is never shared.</span>
                </p>
              </div>
            </form>

            <!-- Inline Submission Confirmation Panel -->
            <div id="contact-confirmation-panel" hidden class="hidden rounded-3xl border border-emerald-500/35 bg-emerald-500/[0.07] dark:bg-emerald-500/[0.11] p-6 sm:p-8">
              <div class="flex items-start gap-3.5">
                <span class="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 inline-flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
                </span>
                <div>
                  <span id="contact-confirmation-badge" class="text-xs font-extrabold uppercase tracking-widest text-emerald-700 dark:text-emerald-300 font-display">Message Ready to Send</span>
                  <h3 id="contact-confirmation-heading" tabindex="-1" class="mt-0.5 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">
                    Thank you for reaching out to Master Your Courses
                  </h3>
                  <p id="contact-confirmation-copy" class="mt-2 text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
                    Choose whichever option below is easiest on your device to deliver your pre-filled inquiry straight to <strong>${escapeHtml(CONTACT_DETAILS.email)}</strong>, or call us toll-free at <strong>${escapeHtml(CONTACT_DETAILS.phoneDisplay)}</strong>.
                  </p>
                </div>
              </div>

              <dl id="contact-confirmation-summary" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm"></dl>

              <div id="contact-direct-delivery-actions" class="mt-6 pt-5 border-t border-emerald-500/25 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
                <a
                  id="contact-mailto-launch"
                  href="mailto:${escapeHtml(CONTACT_DETAILS.email)}"
                  class="min-h-[46px] px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black font-display inline-flex items-center justify-center gap-2 shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>Open in Mail App</span>
                </a>
                <a
                  id="contact-gmail-launch"
                  href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(CONTACT_DETAILS.email)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="min-h-[46px] px-5 py-2.5 rounded-full border border-indigo-500/35 bg-white/90 dark:bg-[#0b1222] hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>Compose in Gmail</span>
                  <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </a>
                <button
                  type="button"
                  id="contact-copy-composed"
                  class="min-h-[46px] px-4 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/85 dark:bg-[#0b1222] hover:bg-white dark:hover:bg-[#121b30] text-xs sm:text-sm font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  <span data-copy-composed-text>Copy Message</span>
                </button>
              </div>

              <div class="mt-4 flex items-center">
                <button
                  type="button"
                  id="contact-reset-button"
                  class="text-xs sm:text-sm font-bold text-slate-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                >
                  &larr; Edit message or write another note
                </button>
              </div>
            </div>

            <!-- Single polite live region for validation & clipboard announcements -->
            <p id="contact-live-announcer" role="status" aria-live="polite" class="visually-hidden"></p>
          </div>

          <!-- Right Column: Academic Consultation Shortcut + Live Calgary Hours + Human Proof -->
          <div class="contact-rail lg:col-span-5 space-y-6">
            <!-- Card A: Academic Consultation -->
            <div class="rounded-[2rem] border border-indigo-500/25 bg-[#060b17] text-white p-7 sm:p-8 shadow-xl relative overflow-hidden">
              <div class="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none"></div>
              <div class="relative z-10">
                <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-indigo-300 font-display">
                  Mapping Out Upcoming Courses?
                </span>
                <h2 class="mt-2 text-xl sm:text-2xl font-black font-display tracking-tight text-white">
                  Book an Academic Consultation
                </h2>
                <p class="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  If you want to talk through your child’s current grades, target exam timeline, and whether 1-on-1 mentorship, a live cohort, or a practice course makes the most sense, schedule a dedicated planning call with an advisor.
                </p>
                <div class="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <button
                    type="button"
                    data-open-consultation
                    class="min-h-[46px] px-6 py-3 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-black font-display inline-flex items-center justify-center gap-2 transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <span>Book a Consultation</span>
                    <svg aria-hidden="true" class="lucide w-4 h-4" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </button>
                  <a
                    href="./programs/index.html"
                    class="min-h-[46px] px-5 py-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <span>Browse Programs</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            <!-- Card B: Support Hours + Live Calgary Timezone Indicator -->
            <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] p-6 sm:p-8 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-2.5 mb-2">
                <h2 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">
                  Support Hours
                </h2>
                <span
                  id="calgary-live-status"
                  data-calgary-live
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-bold text-slate-700 dark:text-zinc-300 tabular-nums whitespace-nowrap"
                >
                  <span data-live-dot class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
                  <span data-live-text>Mon&ndash;Sat</span>
                </span>
              </div>
              <p class="text-[13px] text-slate-500 dark:text-zinc-400">
                Serving families across Pacific, Mountain, Central, and Eastern time zones.
              </p>

              <dl class="mt-4 divide-y divide-slate-200/80 dark:divide-white/10 text-sm">
                <div class="py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-start justify-between gap-x-4 gap-y-0.5">
                  <dt class="font-bold text-slate-800 dark:text-zinc-200">Monday – Friday</dt>
                  <dd class="min-[420px]:text-right font-semibold tabular-nums text-slate-600 dark:text-zinc-300">9:00 AM – 7:00 PM MT</dd>
                </div>
                <div class="py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-start justify-between gap-x-4 gap-y-0.5">
                  <dt class="font-bold text-slate-800 dark:text-zinc-200">Saturday</dt>
                  <dd class="min-[420px]:text-right font-semibold tabular-nums text-slate-600 dark:text-zinc-300">10:00 AM – 4:00 PM MT</dd>
                </div>
                <div class="py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-start justify-between gap-x-4 gap-y-0.5">
                  <dt class="font-bold text-slate-800 dark:text-zinc-200">Enrolled Family Support</dt>
                  <dd class="min-[420px]:text-right font-semibold text-emerald-700 dark:text-emerald-400">Same-day priority</dd>
                </div>
                <div class="py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-start justify-between gap-x-4 gap-y-0.5">
                  <dt class="font-bold text-slate-800 dark:text-zinc-200">Schools &amp; Educators</dt>
                  <dd class="min-[420px]:text-right">
                    <a href="./schools.html" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">School Partnerships &rarr;</a>
                  </dd>
                </div>
              </dl>
            </div>

            <!-- Card C: Human Faculty & Verified Family Reviews -->
            <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] p-6 sm:p-7 shadow-sm space-y-5">
              <div class="flex items-center gap-3.5 lg:hidden">
                <div class="flex -space-x-2.5 shrink-0">
                  <img
                    src="./mentors/zoey.png"
                    alt="Zoey, AP Biology specialist"
                    width="40"
                    height="40"
                    loading="lazy"
                    class="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]"
                  />
                  <img
                    src="./mentors/Dr.piri.jpg"
                    alt="Dr. Hossein Piri, Mathematics and AI mentor"
                    width="40"
                    height="40"
                    loading="lazy"
                    class="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]"
                  />
                  <img
                    src="./mentors/sherri.png"
                    alt="Dr. Sherri Sadr, Pre-Health science mentor"
                    width="40"
                    height="40"
                    loading="lazy"
                    class="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white dark:ring-[#0b1222] bg-slate-200 dark:bg-[#121b30]"
                  />
                </div>
                <div>
                  <p class="text-sm font-black font-display text-slate-950 dark:text-white leading-snug">Real Educators &amp; Advisors Reply</p>
                  <p class="text-[13px] text-slate-500 dark:text-zinc-400 mt-0.5">Every inquiry goes straight to our academic team.</p>
                </div>
              </div>

              <div class="max-lg:pt-5 max-lg:border-t lg:!mt-0 border-slate-200/80 dark:border-white/10">
                <p class="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display mb-3">
                  Read Our Public Reviews
                </p>
                <div class="grid grid-cols-3 gap-2">
                  <a
                    href="https://share.google/cBL2KtR6B1Tf5YcvD"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="min-h-[40px] px-2 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:border-indigo-500/50 hover:bg-white dark:hover:bg-white/10 text-[13px] font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>Google</span><span aria-hidden="true" class="text-slate-400">&#8599;</span><span class="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  <a
                    href="https://ca.trustpilot.com/review/masteryourcourses.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="min-h-[40px] px-2 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:border-indigo-500/50 hover:bg-white dark:hover:bg-white/10 text-[13px] font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>Trustpilot</span><span aria-hidden="true" class="text-slate-400">&#8599;</span><span class="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  <a
                    href="https://www.facebook.com/Masteryourcourseswithmas/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="min-h-[40px] px-2 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:border-indigo-500/50 hover:bg-white dark:hover:bg-white/10 text-[13px] font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>Facebook</span><span aria-hidden="true" class="text-slate-400">&#8599;</span><span class="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>

              <div class="pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <a href="./results.html" class="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>See Student Results</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a href="./login.html" class="min-h-[40px] px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[13px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
                  <span>Enrolled? Portal Sign In</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <!-- Card D (desktop): quick-answers shortcut that balances the rail against the form -->
            <a
              href="#contact-faq"
              class="group hidden lg:flex items-center gap-4 rounded-[2rem] border border-dashed border-slate-300 dark:border-white/15 bg-white/50 dark:bg-white/[0.03] hover:bg-white dark:hover:bg-[#0b1222] hover:border-indigo-500/50 p-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span class="w-11 h-11 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center shrink-0">
                <svg aria-hidden="true" class="lucide w-5 h-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              </span>
              <span class="flex-1">
                <span class="block text-sm font-black font-display text-slate-950 dark:text-white">Have a quick question?</span>
                <span class="block mt-0.5 text-[13px] text-slate-500 dark:text-zinc-400">See common answers before reaching out.</span>
              </span>
              <span aria-hidden="true" class="text-indigo-600 dark:text-indigo-400 font-bold transition-transform group-hover:translate-y-0.5">&darr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Calgary Office & Interactive Map -->
    <section id="calgary-office-map" class="surface-indigo surface-full-bleed section-space-major border-b border-slate-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-10">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-4">
            Headquarters &bull; Downtown Calgary
          </span>
          <h2 class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
            Our Calgary Office Location
          </h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            Located at Canada Trust Centre in the heart of downtown Calgary, while supporting students online across North America.
          </p>
        </div>

        <div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <!-- Office Details Column -->
          <div class="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/10">
            <div class="space-y-6">
              <div>
                <p class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-display">
                  Mailing &amp; Office Address
                </p>
                <address class="not-italic mt-3 space-y-1 text-slate-800 dark:text-zinc-200">
                  <p class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Master Your Courses Inc.</p>
                  <p class="text-base font-semibold pt-1">${escapeHtml(CONTACT_DETAILS.unitDetail)}</p>
                  <p class="text-sm font-bold text-indigo-600 dark:text-indigo-400">${escapeHtml(CONTACT_DETAILS.buildingName)}</p>
                  <p class="text-base font-semibold">${escapeHtml(CONTACT_DETAILS.streetNumberAndName)}</p>
                  <p class="text-base font-semibold">${escapeHtml(CONTACT_DETAILS.city)}, ${escapeHtml(CONTACT_DETAILS.region)} ${escapeHtml(CONTACT_DETAILS.postalCode)}</p>
                  <p class="text-sm text-slate-500 dark:text-zinc-400">${escapeHtml(CONTACT_DETAILS.countryName)}</p>
                </address>
              </div>

              <dl class="space-y-3 pt-5 border-t border-slate-200/80 dark:border-white/10 text-sm">
                <div class="flex items-start gap-3">
                  <svg aria-hidden="true" class="lucide w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" viewBox="0 0 24 24"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                  <div>
                    <dt class="font-bold text-slate-900 dark:text-white">Suite &amp; Building</dt>
                    <dd class="text-slate-600 dark:text-zinc-300 mt-0.5">Suite 3016, Canada Trust Centre, on 7th Avenue SW in the downtown core.</dd>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg aria-hidden="true" class="lucide w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" viewBox="0 0 24 24"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>
                  <div>
                    <dt class="font-bold text-slate-900 dark:text-white">Transit &amp; Skywalk Access</dt>
                    <dd class="text-slate-600 dark:text-zinc-300 mt-0.5">Steps from 3 Street SW &amp; 4 Street SW CTrain stations with direct +15 Skywalk access.</dd>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg aria-hidden="true" class="lucide w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <div>
                    <dt class="font-bold text-slate-900 dark:text-white">Visiting Policy</dt>
                    <dd class="text-slate-600 dark:text-zinc-300 mt-0.5">All student sessions take place live online; in-person Calgary office visits are welcomed by appointment.</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div class="mt-7 pt-5 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 gap-2.5">
              <a
                href="${escapeHtml(CONTACT_DETAILS.googleMapsDirectionsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="col-span-2 min-h-[46px] px-4 py-2.5 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-sm font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Open in Google Maps</span>
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </a>
              <a
                href="${escapeHtml(CONTACT_DETAILS.appleMapsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="min-h-[44px] px-3 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-[13px] font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Apple Maps</span>
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </a>
              <button
                type="button"
                data-copy-text="${escapeHtml(CONTACT_DETAILS.fullAddress)}"
                aria-label="Copy Calgary office address"
                class="min-h-[44px] px-3 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-[13px] font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <svg aria-hidden="true" class="lucide w-3.5 h-3.5" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span data-copy-button-text>Copy Address</span>
              </button>
            </div>
          </div>

          <!-- Embedded Map Column -->
          <div id="office-map-stage" class="office-map-stage lg:col-span-7 flex flex-col bg-slate-100 dark:bg-[#060b17]">
            <div class="px-5 py-3 bg-slate-50 dark:bg-[#0b1222] border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-bold text-slate-800 dark:text-zinc-200 inline-flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-indigo-500" aria-hidden="true"></span>
                Suite 3016, 3000-421 7th Avenue SW &bull; Calgary, AB T2P 4K9
              </span>
              <button
                type="button"
                id="toggle-map-appearance"
                aria-pressed="false"
                class="hidden dark:inline-flex min-h-[30px] items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span id="toggle-map-appearance-label">Standard Light Map</span>
              </button>
            </div>
            <div class="flex-1 min-h-[22rem] sm:min-h-[27rem]">
              <iframe
                id="office-google-map"
                title="Map showing Master Your Courses office at Suite 3016, 3000-421 7th Avenue SW, Calgary, AB T2P 4K9"
                src="${escapeHtml(CONTACT_DETAILS.googleMapsEmbedUrl)}"
                width="800"
                height="520"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
                class="office-map-iframe w-full h-full min-h-[22rem] sm:min-h-[27rem] border-0 block"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact FAQs -->
    <section id="contact-faq" aria-labelledby="contact-faq-heading" class="section-space-major max-w-4xl mx-auto px-6">
      <div class="text-center mb-10">
        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-widest font-display mb-3">
          Quick Answers
        </span>
        <h2 id="contact-faq-heading" class="text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
          Common Questions Before Reaching Out
        </h2>
      </div>

      <div class="space-y-3.5">
        ${CONTACT_FAQS.map((faq, index) => `
        <details${index === 0 ? " open" : ""} class="contact-faq-item rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] px-6 py-5 shadow-sm">
          <summary class="cursor-pointer font-bold font-display text-base sm:text-lg text-slate-950 dark:text-white flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg">
            <span>${escapeHtml(faq.question)}</span>
            <svg aria-hidden="true" class="lucide contact-faq-chevron w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <p class="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            ${escapeHtml(faq.answer)}
          </p>
        </details>`).join("")}
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {
      const form = document.getElementById("contact-inquiry-form");
      const confirmPanel = document.getElementById("contact-confirmation-panel");
      const confirmBadge = document.getElementById("contact-confirmation-badge");
      const confirmHeading = document.getElementById("contact-confirmation-heading");
      const confirmCopy = document.getElementById("contact-confirmation-copy");
      const confirmSummary = document.getElementById("contact-confirmation-summary");
      const directDeliveryActions = document.getElementById("contact-direct-delivery-actions");
      const mailtoLaunch = document.getElementById("contact-mailto-launch");
      const gmailLaunch = document.getElementById("contact-gmail-launch");
      const copyComposedBtn = document.getElementById("contact-copy-composed");
      const resetButton = document.getElementById("contact-reset-button");
      const submitButton = document.getElementById("contact-submit-button");
      const submitLabel = document.getElementById("contact-submit-label");
      const submitError = document.getElementById("contact-submit-error");
      const announcer = document.getElementById("contact-live-announcer");
      const mapStage = document.getElementById("office-map-stage");
      const mapAppearanceBtn = document.getElementById("toggle-map-appearance");
      const mapAppearanceLabel = document.getElementById("toggle-map-appearance-label");
      const defaultTitle = document.title;
      let latestComposedClipboard = "";

      // 1. Live Calgary (America/Edmonton) support-hours indicator
      const updateCalgaryStatus = () => {
        const pills = document.querySelectorAll("[data-calgary-live]");
        if (!pills.length || typeof Intl === "undefined") return;
        try {
          const now = new Date();
          const parts = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Edmonton",
            weekday: "short",
            hour: "numeric",
            minute: "2-digit",
            hour12: false
          }).formatToParts(now);
          const weekday = parts.find(p => p.type === "weekday")?.value || "";
          const rawHour = Number(parts.find(p => p.type === "hour")?.value ?? NaN);
          const hour = rawHour === 24 ? 0 : rawHour;
          const minute = Number(parts.find(p => p.type === "minute")?.value ?? 0);
          if (Number.isNaN(hour)) return;

          const totalMins = hour * 60 + minute;
          const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);
          const isSaturday = weekday === "Sat";
          const isOpen =
            (isWeekday && totalMins >= 9 * 60 && totalMins < 19 * 60) ||
            (isSaturday && totalMins >= 10 * 60 && totalMins < 16 * 60);

          pills.forEach(pill => {
            const dot = pill.querySelector("[data-live-dot]");
            const text = pill.querySelector("[data-live-text]");
            if (dot) {
              dot.className = isOpen
                ? "w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                : "w-2 h-2 rounded-full bg-amber-500";
            }
            if (text) {
              text.textContent = isOpen
                ? "Open Now"
                : "After Hours";
            }
          });
        } catch (_) {}
      };
      updateCalgaryStatus();

      // 2. Dark-mode map appearance toggle (Auto Dark Map <-> Standard Light Map)
      mapAppearanceBtn?.addEventListener("click", () => {
        if (!mapStage) return;
        const willForceLight = mapStage.getAttribute("data-map-light") !== "true";
        if (willForceLight) mapStage.setAttribute("data-map-light", "true");
        else mapStage.removeAttribute("data-map-light");
        mapAppearanceBtn.setAttribute("aria-pressed", String(willForceLight));
        if (mapAppearanceLabel) {
          mapAppearanceLabel.textContent = willForceLight ? "Dark-Tinted Map" : "Standard Light Map";
        }
      });

      // 3. Consultation modal triggers
      document.querySelectorAll("[data-open-consultation]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof window.openConsultationModal === "function") {
            window.openConsultationModal();
          }
        });
      });

      // 4. Copy-to-clipboard buttons (email, toll-free number, office address)
      const copyWithFeedback = async (text, btn, textSelector, restoreLabel) => {
        if (!text || !navigator.clipboard?.writeText) return;
        const labelNode = btn.querySelector(textSelector);
        const previousText = labelNode ? labelNode.textContent : restoreLabel;
        try {
          await navigator.clipboard.writeText(text);
          if (labelNode) labelNode.textContent = "Copied";
          if (announcer) announcer.textContent = "Copied to clipboard.";
          setTimeout(() => {
            if (labelNode) labelNode.textContent = previousText;
          }, 2000);
        } catch (_) {}
      };

      document.querySelectorAll("[data-copy-text]").forEach(btn => {
        btn.addEventListener("click", () => {
          copyWithFeedback(btn.getAttribute("data-copy-text") || "", btn, "[data-copy-button-text]", "Copy");
        });
      });

      copyComposedBtn?.addEventListener("click", () => {
        copyWithFeedback(latestComposedClipboard, copyComposedBtn, "[data-copy-composed-text]", "Copy Message");
      });

      if (!form) return;

      // 5. Optional URL query pre-selection (?role=school&topic=school&subject=AP+Biology)
      const params = new URLSearchParams(window.location.search);
      const roleParam = (params.get("role") || "").toLowerCase();
      const roleIdMap = {
        parent: "contact-role-parent",
        student: "contact-role-student",
        enrolled: "contact-role-enrolled",
        school: "contact-role-school",
        educator: "contact-role-school"
      };
      if (roleIdMap[roleParam]) {
        const radio = document.getElementById(roleIdMap[roleParam]);
        if (radio) radio.checked = true;
      }

      const topicSelect = document.getElementById("contact-topic");
      const topicParam = (params.get("topic") || "").toLowerCase();
      const topicValueMap = {
        programs: "Program Questions & Course Fit",
        mentorship: "1-on-1 Mentorship or Live Group Cohorts",
        cohort: "1-on-1 Mentorship or Live Group Cohorts",
        practice: "On-Demand Practice Courses & Textbooks",
        books: "On-Demand Practice Courses & Textbooks",
        support: "Current Student / Enrolled Family Support",
        billing: "Scheduling, Billing, or Account Help",
        school: "School, Club, or District Partnership",
        schools: "School, Club, or District Partnership",
        general: "General Question"
      };
      if (topicSelect && topicValueMap[topicParam]) {
        topicSelect.value = topicValueMap[topicParam];
      }

      const subjectParam = (params.get("subject") || params.get("course") || "").trim();
      const messageField = document.getElementById("contact-message");
      if (subjectParam && messageField && !messageField.value) {
        messageField.value = "Question regarding " + subjectParam + ": ";
      }

      // 6. Deferred validation (:user-invalid + .user-invalid-fallback on untouched submit & fallback browsers)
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
        // When a submit was attempted while novalidate is set, native :user-invalid does not
        // activate on untouched controls, so mirror validity onto .user-invalid-fallback explicitly.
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
        if (el.name === "company_website") return;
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
        el => el.name !== "company_website"
      );
      formControls.forEach(el => syncAria(el));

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

      form.addEventListener("submit", async event => {
        event.preventDefault();
        if (submitError) {
          submitError.hidden = true;
          submitError.classList.add("hidden");
          submitError.textContent = "";
        }

        // Ignore silent bot submissions filling the honeypot
        const honeypot = form.elements.namedItem("company_website");
        if (honeypot && honeypot.value) return;

        if (!form.checkValidity()) {
          const firstInvalid = formControls.find(ctrl => !ctrl.validity.valid);
          formControls.forEach(ctrl => {
            if (!ctrl.validity.valid) {
              dirtyState.set(ctrl, { hasInteracted: true, hasBlurred: true, submitted: true });
              announced.add(ctrl);
              syncAria(ctrl, false);
            }
          });
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        if (submitButton) submitButton.disabled = true;
        if (submitLabel) submitLabel.textContent = "Sending...";

        const data = new FormData(form);
        const senderRole = String(data.get("sender_role") || "Parent / Guardian").trim();
        const fullName = String(data.get("full_name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const phone = String(data.get("phone") || "").trim();
        const topic = String(data.get("topic") || "General Question").trim();
        const message = String(data.get("message") || "").trim();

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
            if (submitLabel) submitLabel.textContent = "Send Message";
            if (submitError) {
              submitError.textContent =
                "We could not reach our message server just now. Please email ${escapeHtml(CONTACT_DETAILS.email)} directly or try again in a moment.";
              submitError.hidden = false;
              submitError.classList.remove("hidden");
            }
            return;
          }
        }

        if (confirmSummary) {
          const summaryRows = [
            ["Reaching Out As", senderRole, false],
            ["Full Name", fullName, false],
            ["Reply Email", email, false],
            ...(phone ? [["Phone Number", phone, false]] : []),
            ["Topic", topic, !phone],
            ["Message", message, true]
          ];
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

        const subject = "[Master Your Courses] " + topic + " - " + fullName;
        const bodyLines = [
          "Name: " + fullName,
          "Role: " + senderRole,
          "Email: " + email,
          ...(phone ? ["Phone: " + phone] : []),
          "Topic: " + topic,
          "",
          message
        ].join("\\r\\n");

        latestComposedClipboard = "To: ${escapeHtml(CONTACT_DETAILS.email)}\\nSubject: " + subject + "\\n\\n" + bodyLines.replace(/\\r\\n/g, "\\n");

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
          if (confirmBadge) confirmBadge.textContent = "Message Sent";
          if (confirmCopy) {
            confirmCopy.textContent =
              "We have received your message and our academic team will reply within one business day.";
          }
          if (directDeliveryActions) {
            directDeliveryActions.hidden = true;
            directDeliveryActions.classList.add("hidden");
          }
        } else {
          if (confirmBadge) confirmBadge.textContent = "Message Ready to Send";
          if (directDeliveryActions) {
            directDeliveryActions.hidden = false;
            directDeliveryActions.classList.remove("hidden");
          }
        }

        if (submitLabel) submitLabel.textContent = "Send Message";
        form.hidden = true;
        form.classList.add("hidden");
        if (confirmPanel) {
          confirmPanel.hidden = false;
          confirmPanel.classList.remove("hidden");
        }
        document.title = "Thank You — " + defaultTitle;
        if (announcer) {
          announcer.textContent = deliveredViaEndpoint
            ? "Thank you. Your message has been sent."
            : "Thank you. Your message details are ready.";
        }
        confirmHeading?.focus();
      });

      resetButton?.addEventListener("click", () => {
        form.reset();
        formControls.forEach(ctrl => {
          dirtyState.delete(ctrl);
          ctrl.classList.remove("user-invalid-fallback", "user-valid-fallback");
          syncAria(ctrl, false);
        });
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send Message";
        if (confirmPanel) {
          confirmPanel.hidden = true;
          confirmPanel.classList.add("hidden");
        }
        form.hidden = false;
        form.classList.remove("hidden");
        document.title = defaultTitle;
        document.getElementById("contact-name")?.focus();
      });
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title,
    description,
    canonicalPath: "contact.html",
    noindex: false,
    jsonLd,
    extraHeadCss,
    bodyHtml,
    extraBodyScripts
  });
}
