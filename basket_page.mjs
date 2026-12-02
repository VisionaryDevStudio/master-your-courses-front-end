/*
 * /basket/ page: items on the left, order summary and checkout on the right (stacked on phones).
 * Checkout: sign in or create an account (nobody pays signed out), then one payment for everything.
 * See basket.mjs for the basket store and the Stripe notes.
 */
import { PHASE3_DASHBOARD_DIR } from "./account_menu.mjs";
import { renderSharedShell } from "./site_shell.mjs";
import { ICON_BAG, GOOGLE_G, svg } from "./basket.mjs";

const FIELD = "bk-input w-full rounded-xl border border-border bg-background px-4 text-foreground";
const LABEL = "block text-sm font-semibold text-foreground mb-1.5";
const PRIMARY = "w-full min-h-[50px] rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";
const LINK_BTN = "font-bold text-brand hover:underline";

const PAGE_CSS = `
    .bk-input { font: inherit; font-size: max(1rem, 1em); min-block-size: 3rem; }
    .bk-input::placeholder { color: hsl(var(--muted-foreground)); }
    .bk-input:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .bk-card { border: 1px solid hsl(var(--border)); border-radius: 1.5rem; background: hsl(var(--background)); }
    .bk-item + .bk-item { border-top: 1px solid hsl(var(--border)); }
    .bk-kind { font-size: 0.6875rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: rgb(var(--color-brand)); }
    .bk-select { appearance: none; font: inherit; font-size: max(1rem, 0.875rem); min-height: 2.5rem; padding: 0 2.25rem 0 0.85rem; border: 1px solid hsl(var(--border)); border-radius: 0.75rem; background: hsl(var(--background)) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 0.7rem center / 1rem; color: hsl(var(--foreground)); }
    .bk-select:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 1px; }
    .bk-field { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; min-block-size: 2.9rem; padding: 0 0.9rem; border-radius: 0.75rem; border: 1px solid hsl(var(--border)); background: hsl(var(--background)); font-size: 0.8rem; font-weight: 600; color: hsl(var(--foreground)); }
    .bk-field span { color: hsl(var(--muted-foreground)); font-weight: 500; }
    .bk-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.25rem; padding: 0.25rem; border-radius: 999px; background: hsl(var(--muted)); }
    .bk-tabs button { min-height: 2.5rem; border-radius: 999px; font-size: 0.875rem; font-weight: 700; color: hsl(var(--muted-foreground)); }
    .bk-tabs button[aria-pressed="true"] { background: hsl(var(--background)); color: hsl(var(--foreground)); box-shadow: 0 1px 3px rgb(15 23 42 / 0.14); }
    .bk-tabs button:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    [data-bk] [hidden] { display: none !important; }
    [data-bk-step] { scroll-margin-top: 5.5rem; }
    @media (min-width: 1024px) { .bk-aside { position: sticky; top: 6.5rem; } }
    .bk-bar { position: fixed; inset: auto 0 0 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom)); background: hsl(var(--background)); border-top: 1px solid hsl(var(--border)); box-shadow: 0 -8px 24px rgb(15 23 42 / 0.08); }
    @media (min-width: 1024px) { .bk-bar { display: none !important; } }
`;

export function renderBasketPage() {
  const bodyHtml = `
    <section data-bk class="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div data-bk-main>
        <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-foreground focus:outline-none">Your Basket</h1>
        <p data-bk-count class="mt-2 text-sm text-muted-foreground"></p>

        <!-- Empty -->
        <div data-bk-empty hidden class="bk-card mt-8 px-6 py-14 text-center">
          <span class="mx-auto w-14 h-14 rounded-full bg-brand/10 text-brand flex items-center justify-center">${svg(ICON_BAG, "w-6 h-6")}</span>
          <h2 class="mt-5 text-xl font-black font-display text-foreground">Your basket is empty</h2>
          <p class="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">Add courses, live cohorts or study guides, then check out once for all of them.</p>
          <a href="programs/index.html" class="mt-6 inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-sm">Browse Programs</a>
        </div>

        <div data-bk-full hidden class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <!-- Items -->
          <div class="lg:col-span-7">
            <ul data-bk-list role="list" class="bk-card px-5 sm:px-6"></ul>
            <a href="programs/index.html" class="mt-4 inline-flex items-center gap-1.5 text-sm ${LINK_BTN}">&larr; Keep browsing</a>
          </div>

          <!-- Summary and checkout -->
          <aside class="bk-aside lg:col-span-5" aria-labelledby="bk-summary-heading">
            <div class="bk-card p-5 sm:p-6 space-y-5">
              <h2 id="bk-summary-heading" class="text-lg font-black font-display text-foreground">Order Summary</h2>
              <dl class="text-sm divide-y divide-border">
                <div class="flex items-baseline justify-between gap-3 pb-3"><dt class="font-bold text-foreground">Due today</dt><dd data-bk-today class="text-2xl font-black font-display tabular-nums text-foreground"></dd></div>
                <div data-bk-later-wrap class="pt-3"><dt class="text-muted-foreground mb-1.5">Later</dt><dd><ul data-bk-later role="list" class="space-y-2.5"></ul></dd></div>
              </dl>
              <p data-bk-trial-note hidden class="text-xs text-muted-foreground leading-relaxed">Each course starts with its own 3-day free trial. Cancel a course before its trial ends and you won’t be charged for it.</p>

              <!-- Step: summary -->
              <div data-bk-step="summary">
                <button type="button" data-bk-checkout class="${PRIMARY}">Checkout</button>
              </div>

              <!-- Step: account -->
              <div data-bk-step="account" hidden class="space-y-4 border-t border-border pt-5">
                <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Your account</p>
                <div class="bk-tabs" role="group" aria-label="Account">
                  <button type="button" data-bk-mode="signup" aria-pressed="true">Create account</button>
                  <button type="button" data-bk-mode="signin" aria-pressed="false">Sign in</button>
                </div>
                <button type="button" data-bk-google class="w-full min-h-[50px] rounded-full border border-border bg-background hover:bg-muted text-foreground font-bold text-base inline-flex items-center justify-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">${GOOGLE_G}Continue with Google</button>
                <p class="flex items-center gap-3 text-xs font-semibold text-muted-foreground" aria-hidden="true"><span class="h-px flex-1 bg-border"></span>or use your email<span class="h-px flex-1 bg-border"></span></p>
                <form data-bk-account class="space-y-4" novalidate>
                  <div><label for="bk-email" class="${LABEL}">Email</label><input type="email" id="bk-email" inputmode="email" autocomplete="email" placeholder="you@example.com" class="${FIELD}" /></div>
                  <div>
                    <div class="flex items-baseline justify-between gap-3"><label for="bk-password" class="${LABEL}">Password</label><button type="button" data-bk-forgot hidden class="text-xs ${LINK_BTN}">Forgot password?</button></div>
                    <input type="password" id="bk-password" autocomplete="new-password" placeholder="At least 8 characters" class="${FIELD}" />
                  </div>
                  <p data-bk-note hidden role="status" class="text-xs font-semibold text-muted-foreground"></p>
                  <p data-bk-error hidden role="alert" class="text-xs font-bold text-danger"></p>
                  <button type="submit" data-bk-account-submit class="${PRIMARY}">Create Account &amp; Continue</button>
                </form>
                <button type="button" data-bk-back class="w-full text-sm ${LINK_BTN}">Back to summary</button>
              </div>

              <!-- Step: payment -->
              <div data-bk-step="payment" hidden class="space-y-4 border-t border-border pt-5">
                <div class="flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
                  <span class="min-w-0 flex-1 text-sm leading-snug"><span class="block text-muted-foreground">Signed in as</span><strong data-bk-user class="block truncate text-foreground"></strong></span>
                  <button type="button" data-bk-switch class="shrink-0 text-xs ${LINK_BTN}">Switch account</button>
                </div>
                <div data-bk-card class="space-y-4">
                  <!-- DEV: Stripe Express Checkout Element (Apple Pay / Google Pay). -->
                  <div class="grid grid-cols-2 gap-2.5">
                    <button type="button" data-bk-pay="apple" aria-label="Apple Pay" class="min-h-[48px] rounded-xl bg-black text-white inline-flex items-center justify-center gap-1 font-semibold text-lg dark:ring-1 dark:ring-white/20"><svg aria-hidden="true" class="w-[18px] h-[18px] -mt-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.5 1.2 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.4-4.2ZM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z"/></svg>Pay</button>
                    <button type="button" data-bk-pay="google" aria-label="Google Pay" class="min-h-[48px] rounded-xl bg-black text-white inline-flex items-center justify-center gap-1.5 font-semibold text-lg dark:ring-1 dark:ring-white/20"><span class="w-5 h-5 rounded-full bg-white flex items-center justify-center">${GOOGLE_G.replace('class="w-5 h-5"', 'class="w-3.5 h-3.5"')}</span>Pay</button>
                  </div>
                  <p class="flex items-center gap-3 text-xs font-semibold text-muted-foreground" aria-hidden="true"><span class="h-px flex-1 bg-border"></span>or pay with card<span class="h-px flex-1 bg-border"></span></p>
                  <!-- DEV: Stripe Payment Element mounts here. -->
                  <div class="rounded-2xl border border-border p-4 space-y-3" aria-label="Card details">
                    <div class="bk-field">Card number<span>1234 1234 1234 1234</span></div>
                    <div class="grid grid-cols-2 gap-3"><div class="bk-field">Expiry<span>MM / YY</span></div><div class="bk-field">CVC<span>123</span></div></div>
                    <p class="flex items-center gap-1.5 text-[11px] text-muted-foreground"><svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Payments are processed securely by Stripe.</p>
                  </div>
                  <p data-bk-terms class="text-xs text-muted-foreground leading-relaxed"></p>
                  <button type="button" data-bk-pay="card" class="${PRIMARY}"></button>
                  <p class="text-center text-sm text-muted-foreground">Is a parent paying? <button type="button" data-bk-to-parent class="${LINK_BTN}">Send them a link instead</button></p>
                </div>
                <form data-bk-parent hidden class="space-y-4" novalidate>
                  <div><label for="bk-parent-email" class="${LABEL}">Parent’s email</label><input type="email" id="bk-parent-email" inputmode="email" autocomplete="off" placeholder="parent@example.com" class="${FIELD}" /></div>
                  <p class="text-xs text-muted-foreground leading-relaxed">We’ll email your parent a secure link to this basket. Everything starts as soon as they pay.</p>
                  <p data-bk-parent-error hidden role="alert" class="text-xs font-bold text-danger">Please enter a valid email address.</p>
                  <button type="submit" class="${PRIMARY}">Send Link to My Parent</button>
                  <button type="button" data-bk-to-card class="w-full text-sm ${LINK_BTN}">I’ll pay myself</button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <!-- Phones: checkout stays one tap away while browsing the items -->
      <div data-bk-bar hidden class="bk-bar lg:hidden">
        <p class="min-w-0"><span class="block text-xs text-muted-foreground">Due today</span><strong data-bk-bar-total class="block text-lg font-black font-display tabular-nums text-foreground"></strong></p>
        <button type="button" data-bk-bar-go class="min-h-[48px] px-6 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base">Checkout</button>
      </div>

      <!-- Done -->
      <div data-bk-done hidden class="max-w-xl mx-auto text-center">
        <span class="mx-auto w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">${svg('<path d="M20 6 9 17l-5-5"/>', "w-7 h-7")}</span>
        <h1 data-bk-done-title tabindex="-1" class="mt-5 text-3xl font-black font-display tracking-tight text-foreground focus:outline-none">You’re All Set</h1>
        <p data-bk-done-line class="mt-3 text-sm text-muted-foreground leading-relaxed"></p>
        <ul data-bk-done-list role="list" class="mt-6 bk-card text-left text-sm divide-y divide-border"></ul>
        <div class="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <a data-bk-done-primary href="dashboard/index.html" class="phase-before-3 inline-flex items-center justify-center min-h-[50px] px-6 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base">Go to My Dashboard</a>
          <a data-bk-done-primary href="${PHASE3_DASHBOARD_DIR}dashboard/" data-phase="3" class="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base">Go to My Dashboard</a>
          <a href="programs/index.html" class="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full border border-border text-foreground font-bold text-base hover:bg-muted">Keep Browsing</a>
        </div>
      </div>
    </section>`;

  const extraBodyScripts = `
  <script>
    (() => {
      // Basket page (front-end prototype). DEV: at "Pay", create one Stripe Checkout Session for every
      // item (see basket.mjs), confirm it, then clear the basket and show the done screen.
      const root = document.querySelector("[data-bk]");
      const TERMS_URL = "./terms.html#refunds-and-cancellations";
      const $ = s => root.querySelector(s);
      const $$ = s => [...root.querySelectorAll(s)];
      const money = n => "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      const dateIn = days => new Date(Date.now() + days * 864e5).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
      const KIND = { course: "On-Demand Course", cohort: "Live Cohort", book: "Digital Book" };
      const validEmail = v => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v);
      const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const opt = item => (item.options || []).find(o => o.key === item.option) || (item.options || [])[0] || { today: 0 };
      let step = "summary";
      let signIn = false;

      const describe = item => {
        const o = opt(item);
        if (o.trialDays) return { today: 0, todayText: "Free for " + o.trialDays + " days", later: o.then + " from " + dateIn(o.trialDays) };
        return { today: o.today, todayText: money(o.today), later: o.then || "" };
      };

      function render() {
        const items = window.MYC_BASKET.items();
        const n = items.length;
        $("[data-bk-empty]").hidden = n > 0;
        $("[data-bk-full]").hidden = n === 0;
        $("[data-bk-count]").textContent = n ? n + (n === 1 ? " item" : " items") + " · one checkout for everything" : "";
        if (!n) return;
        $("[data-bk-list]").innerHTML = items.map(item => {
          const d = describe(item);
          const o = opt(item);
          const choose = item.options.length > 1
            ? '<label class="sr-only" for="bk-opt-' + esc(item.id) + '">' + (item.kind === "course" ? "Plan" : "Payment option") + '</label><select id="bk-opt-' + esc(item.id) + '" class="bk-select" data-bk-option="' + esc(item.id) + '">' + item.options.map(x => '<option value="' + esc(x.key) + '"' + (x.key === o.key ? " selected" : "") + ">" + esc(x.label) + (x.trialDays ? " · " + esc(x.then) : x.then ? " · " + money(x.today) + " today" : " · " + money(x.today)) + "</option>").join("") + "</select>"
            : item.kind === "book" ? "" : '<p class="text-sm text-muted-foreground">' + esc(o.label) + "</p>";
          return '<li class="bk-item py-5 flex gap-4">' +
            '<div class="min-w-0 flex-1">' +
              '<p class="bk-kind">' + KIND[item.kind] + "</p>" +
              '<a href="' + esc(item.href) + '" class="mt-1 block font-black font-display text-base sm:text-lg text-foreground hover:underline leading-snug">' + esc(item.title) + "</a>" +
              (item.sub ? '<p class="mt-0.5 text-sm text-muted-foreground">' + esc(item.sub) + "</p>" : "") +
              '<div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">' + choose + '<button type="button" class="text-sm font-semibold text-muted-foreground hover:text-foreground underline underline-offset-4" data-bk-remove="' + esc(item.id) + '">Remove<span class="sr-only"> ' + esc(item.title) + "</span></button></div>" +
            "</div>" +
            '<div class="shrink-0 text-right"><p class="font-black font-display tabular-nums text-foreground">' + (d.today ? money(d.today) : "$0") + '</p><p class="text-xs text-muted-foreground">' + (d.today ? "today" : esc(d.todayText)) + "</p></div>" +
          "</li>";
        }).join("");

        const rows = items.map(item => ({ item, d: describe(item) }));
        const today = rows.reduce((sum, r) => sum + r.d.today, 0);
        const later = rows.filter(r => r.d.later);
        $("[data-bk-today]").textContent = money(today);
        $("[data-bk-bar-total]").textContent = money(today);
        $("[data-bk-later-wrap]").hidden = !later.length;
        $("[data-bk-later]").innerHTML = later.map(r => '<li><span class="block text-foreground font-semibold">' + esc(r.item.title) + '</span><span class="block text-muted-foreground">' + esc(r.d.later) + "</span></li>").join("");
        const hasTrial = items.some(i => opt(i).trialDays);
        $("[data-bk-trial-note]").hidden = !hasTrial;
        $("[data-bk-pay=card]").textContent = today > 0 ? "Pay " + money(today) : "Start My Free Trial";
        $("[data-bk-terms]").textContent = (today > 0 ? "You’ll be charged " + money(today) + " today. " : "You won’t be charged today. ") +
          (hasTrial ? "Cancel a course in Billing & Subscription before its trial ends and you won’t pay for it. " : "") +
          "Charges after a trial and tuition already paid are non-refundable. ";
        const terms = document.createElement("a");
        terms.href = TERMS_URL; terms.target = "_blank"; terms.rel = "noopener"; terms.className = "font-semibold text-brand hover:underline"; terms.textContent = "Terms";
        $("[data-bk-terms]").append(terms);
      }

      function show(next) {
        step = next;
        $$("[data-bk-step]").forEach(el => { el.hidden = el.dataset.bkStep !== next; });
        if (next === "payment") {
          const u = window.MYC_AUTH?.user();
          $("[data-bk-user]").textContent = u ? u.email : "";
          $("[data-bk-card]").hidden = false;
          $("[data-bk-parent]").hidden = true;
        }
        if (typeof syncBar === "function") syncBar();
        if (next !== "summary" && window.matchMedia("(max-width: 1023px)").matches) $("[data-bk-step='" + next + "']").scrollIntoView({ block: "start", behavior: "smooth" });
      }
      const setMode = mode => {
        signIn = mode === "signin";
        $$("[data-bk-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.bkMode === mode)));
        $("[data-bk-account-submit]").textContent = signIn ? "Sign In & Continue" : "Create Account & Continue";
        const pass = $("#bk-password");
        pass.autocomplete = signIn ? "current-password" : "new-password";
        pass.placeholder = signIn ? "Your password" : "At least 8 characters";
        $("[data-bk-forgot]").hidden = !signIn;
        $("[data-bk-note]").hidden = true;
        $("[data-bk-error]").hidden = true;
      };
      const signedIn = email => { window.MYC_AUTH?.signIn({ email }); show("payment"); };

      root.addEventListener("click", e => {
        const t = e.target.closest("button, a");
        if (!t) return;
        if (t.dataset.bkRemove) { window.MYC_BASKET.remove(t.dataset.bkRemove); render(); if (!window.MYC_BASKET.items().length) show("summary"); return; }
        if (t.matches("[data-bk-checkout]")) { show(window.MYC_AUTH?.user() ? "payment" : "account"); return; }
        if (t.matches("[data-bk-back]")) { show("summary"); return; }
        if (t.dataset.bkMode) { setMode(t.dataset.bkMode); return; }
        if (t.matches("[data-bk-google]")) { signedIn("you@gmail.com"); return; } // DEV: Google sign-in
        if (t.matches("[data-bk-forgot]")) {
          const email = $("#bk-email").value.trim();
          const note = $("[data-bk-note]");
          // DEV: send a password-reset email.
          note.textContent = validEmail(email) ? "If there’s an account for " + email + ", we’ve emailed it a link to reset your password." : "Enter your email above and we’ll send you a reset link.";
          note.hidden = false;
          if (!validEmail(email)) $("#bk-email").focus();
          return;
        }
        if (t.matches("[data-bk-switch]")) { window.MYC_AUTH?.signOut(); setMode("signup"); show("account"); return; }
        if (t.matches("[data-bk-to-parent]")) { $("[data-bk-card]").hidden = true; $("[data-bk-parent]").hidden = false; $("#bk-parent-email").focus(); return; }
        if (t.matches("[data-bk-to-card]")) { $("[data-bk-card]").hidden = false; $("[data-bk-parent]").hidden = true; return; }
        if (t.dataset.bkPay) { finish("paid"); return; } // DEV: confirm the Stripe payment first
      });
      root.addEventListener("change", e => {
        const sel = e.target.closest("[data-bk-option]");
        if (sel) { window.MYC_BASKET.setOption(sel.dataset.bkOption, sel.value); render(); }
      });
      $("[data-bk-account]").addEventListener("submit", e => {
        e.preventDefault();
        const email = $("#bk-email").value.trim();
        const pass = $("#bk-password").value;
        const ok = validEmail(email) && (signIn ? pass.length > 0 : pass.length >= 8);
        const err = $("[data-bk-error]");
        err.textContent = signIn ? "Please enter your email and password." : "Please enter a valid email and a password of at least 8 characters.";
        err.hidden = ok;
        if (ok) signedIn(email); // DEV: create the account or sign in
      });
      $("[data-bk-parent]").addEventListener("submit", e => {
        e.preventDefault();
        const parent = $("#bk-parent-email").value.trim();
        $("[data-bk-parent-error]").hidden = validEmail(parent);
        if (validEmail(parent)) finish("parent", parent); // DEV: email the parent a secure checkout link for this basket
      });

      function finish(how, parent) {
        const items = window.MYC_BASKET.items();
        const user = window.MYC_AUTH?.user()?.email || "";
        const next = items.map(item => {
          const o = opt(item);
          const line = how === "parent" ? "Starts as soon as your parent pays." :
            item.kind === "course" ? "Free trial is on. Full access until " + dateIn(o.trialDays) + ", then " + o.then + "." :
            item.kind === "cohort" ? "Your spot is confirmed. We’ll email the class link and calendar invites." :
            "Download link sent to " + user + ".";
          return '<li class="px-4 py-3"><strong class="block text-foreground">' + esc(item.title) + '</strong><span class="text-muted-foreground">' + esc(line) + "</span></li>";
        }).join("");
        $("[data-bk-done-title]").textContent = how === "parent" ? "We’ve Emailed Your Parent" : "You’re All Set";
        $("[data-bk-done-line]").textContent = how === "parent"
          ? "We sent " + parent + " a secure link to pay for your basket. We’ll email you at " + user + " the moment everything is ready."
          : "We’ve emailed a receipt and next steps to " + user + ".";
        $("[data-bk-done-list]").innerHTML = next;
        document.querySelectorAll("[data-bk-done-primary]").forEach(a => { a.hidden = how === "parent"; });
        if (how !== "parent") window.MYC_BASKET.clear();
        $("[data-bk-main]").hidden = true;
        $("[data-bk-done]").hidden = false;
        window.scrollTo(0, 0);
        $("[data-bk-done-title]").focus({ preventScroll: true });
      }

      // The bar shows while the Checkout button is off screen, during the summary step only.
      let asideVisible = false;
      const syncBar = () => { $("[data-bk-bar]").hidden = asideVisible || step !== "summary" || !window.MYC_BASKET.items().length || !$("[data-bk-done]").hidden; };
      new IntersectionObserver(entries => { asideVisible = entries[0].isIntersecting; syncBar(); }).observe(root.querySelector("[data-bk-checkout]"));
      root.addEventListener("click", e => {
        if (!e.target.closest("[data-bk-bar-go]")) return;
        show(window.MYC_AUTH?.user() ? "payment" : "account");
      });
      root.addEventListener("click", () => setTimeout(syncBar));

      window.addEventListener("storage", e => { if (e.key === "myc_basket") render(); });
      render();
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title: "Your Basket",
    description: "Review the courses, live cohorts and study guides in your basket and check out once for all of them.",
    canonicalPath: "basket.html",
    noindex: true,
    extraHeadCss: PAGE_CSS,
    bodyHtml,
    extraBodyScripts
  });
}
