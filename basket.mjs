/*
 * Basket: buy several courses, cohorts and digital books in one checkout.
 *
 * - renderBasketHead() goes in every page's <head>. It reads the basket before the page paints,
 *   sets <html data-basket="has|empty">, keeps every count badge in sync, and exposes
 *   window.MYC_BASKET.items() / add(item) / remove(id) / setOption(id, key) / clear().
 * - Any button with data-basket-add='{...item JSON...}' adds that item (see basketItem* helpers).
 * - renderBasketLink() / renderBasketLinkMobile() are the header icons. On phones the icon only
 *   appears once something is in the basket, and it takes the theme toggle's spot.
 * - basket_page.mjs renders /basket/: items on the left, summary and checkout on the right.
 *
 * Money rules shown to families:
 * - On-Demand courses start with a free trial: $0 today, then the plan price when the trial ends.
 * - Cohorts and books are charged today (or the first installment of a payment plan).
 * - Nobody pays signed out, and no trial starts without a card on file.
 *
 * Front-end prototype. DEV: the basket lives in localStorage ("myc_basket"). At checkout, create
 * one Stripe Checkout Session (mode: "subscription") with a recurring line item per course
 * (trial_period_days on the subscription) plus one-time line items for books and prepaid cohorts.
 * Cohort installment plans can be a separate subscription with a fixed number of cycles.
 */
const escapeHtml = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

export const ICON_BAG = '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>';
export const svg = (paths, cls) => `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
export const GOOGLE_G = `<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"/></svg>`;

/* ---------- Item builders (used by the pages that sell things) ---------- */

/** On-Demand course with plans, e.g. { yearly: { label, price, per: "year" }, monthly: {...} }. */
export function basketItemCourse({ key, title, href, trialDays, plans, plan }) {
  return {
    id: `course:${key}`,
    kind: "course",
    title,
    href,
    option: plan,
    options: Object.entries(plans).map(([k, p]) => ({ key: k, label: p.label, today: 0, trialDays, then: `$${p.price}/${p.per}` }))
  };
}

/** Live cohort for one session, with its payment options ({ key, label, today, then? }). */
export function basketItemCohort({ key, title, href, session, sessionLabel, dates, options, option }) {
  return {
    id: `cohort:${key}:${session}`,
    kind: "cohort",
    title,
    sub: `${sessionLabel} · ${dates}`,
    href,
    option: option || options[0].key,
    options
  };
}

/** Digital book. */
export function basketItemBook({ key, title, href, price }) {
  return { id: `book:${key}`, kind: "book", title, sub: "Digital edition, download link by email", href, option: "digital", options: [{ key: "digital", label: "Digital edition", today: price }] };
}

/** Button that adds an item. `cls` styles it; the label swaps to "In Basket" once added. */
export function renderAddToBasketButton(item, cls) {
  return `<button type="button" data-basket-add="${escapeHtml(JSON.stringify(item))}" class="${cls}">${svg(ICON_BAG, "w-4 h-4 shrink-0")}<span data-basket-label>Add to Basket</span></button>`;
}

/* ---------- Head: store, badges, add buttons, toast ---------- */

const CSS = `
    .hdr-basket { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem; border-radius: 999px; color: hsl(var(--muted-foreground)); transition: color 150ms ease, background-color 150ms ease; }
    @media (hover: hover) { .hdr-basket:hover { color: hsl(var(--foreground)); background: hsl(var(--muted)); } }
    .hdr-basket:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .hdr-basket[aria-current="page"] { color: hsl(var(--foreground)); }
    .hdr-basket svg { width: 1.25rem; height: 1.25rem; }
    .hdr-basket-count {
      position: absolute; top: -0.1rem; right: -0.2rem; min-width: 1.1rem; height: 1.1rem; padding: 0 0.3rem; border-radius: 999px;
      display: grid; place-items: center; background: rgb(var(--color-brand)); color: hsl(var(--background));
      font-size: 0.6875rem; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; box-shadow: 0 0 0 2px hsl(var(--background));
    }
    html:not([data-basket="has"]) .hdr-basket-count,
    html:not([data-basket="has"]) .hdr-basket-m,
    html[data-basket="has"] [data-basket-hide-m] { display: none !important; }
    @media (min-width: 768px) { html[data-basket="has"] [data-basket-hide-m] { display: inline-flex !important; } }
    [data-basket-add][data-in-basket="true"] { opacity: 0.92; }
    .bk-toast {
      position: fixed; left: 50%; bottom: max(1rem, env(safe-area-inset-bottom)); z-index: 80; width: min(26rem, calc(100vw - 2rem));
      transform: translateX(-50%); display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 0.75rem 0.75rem 1rem; border-radius: 1rem;
      background: hsl(var(--foreground)); color: hsl(var(--background)); box-shadow: 0 18px 40px rgb(15 23 42 / 0.28); font-size: 0.875rem;
    }
    .bk-toast[hidden] { display: none; }
    .bk-toast p { flex: 1; min-width: 0; margin: 0; line-height: 1.35; }
    .bk-toast strong { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .bk-toast a { flex: none; padding: 0.55rem 0.9rem; border-radius: 999px; background: hsl(var(--background)); color: hsl(var(--foreground)); font-weight: 800; text-decoration: none; }
    .bk-toast button { flex: none; width: 2rem; height: 2rem; border-radius: 999px; color: inherit; opacity: 0.7; }
    @media (prefers-reduced-motion: no-preference) { .bk-toast:not([hidden]) { animation: bk-toast-in 0.22s ease-out; } @keyframes bk-toast-in { from { opacity: 0; transform: translate(-50%, 0.5rem); } } }
`;

/* Runs in <head>. No template literals inside (kept literal). */
const HEAD_SCRIPT = String.raw`
(function () {
  var KEY = "myc_basket";
  function read() { try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (_) { return []; } }
  function write(items) { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (_) {} paint(); }
  function paint() {
    var items = read(), n = items.length;
    document.documentElement.dataset.basket = n ? "has" : "empty";
    if (!document.body) return;
    document.querySelectorAll("[data-basket-count]").forEach(function (el) { el.textContent = String(n); });
    document.querySelectorAll("[data-basket-link]").forEach(function (a) { a.setAttribute("aria-label", n ? "Basket, " + n + (n === 1 ? " item" : " items") : "Basket, empty"); });
    document.querySelectorAll("[data-basket-add]").forEach(function (btn) {
      var item; try { item = JSON.parse(btn.getAttribute("data-basket-add")); } catch (_) { return; }
      var found = items.filter(function (i) { return i.id === item.id && i.option === item.option; }).length > 0;
      btn.dataset.inBasket = String(found);
      var label = btn.querySelector("[data-basket-label]");
      if (label) label.textContent = found ? "In Basket · View" : "Add to Basket";
    });
  }
  function basketHref() { var a = document.querySelector("[data-basket-link]"), h = a ? a.href : "basket/"; return window.MYC_LOCAL_URL ? window.MYC_LOCAL_URL(h) : h; }
  var toastTimer;
  function toast(title, note) {
    var t = document.getElementById("bk-toast");
    if (!t) {
      t = document.createElement("div"); t.id = "bk-toast"; t.className = "bk-toast"; t.setAttribute("role", "status"); t.hidden = true;
      t.innerHTML = '<p><span data-t-note></span><strong data-t-title></strong></p><a data-t-link>View Basket</a><button type="button" aria-label="Dismiss">&times;</button>';
      t.querySelector("button").addEventListener("click", function () { t.hidden = true; });
      document.body.appendChild(t);
    }
    t.querySelector("[data-t-note]").textContent = note;
    t.querySelector("[data-t-title]").textContent = title;
    t.querySelector("[data-t-link]").href = basketHref();
    t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 6000);
  }
  window.MYC_BASKET = {
    items: read,
    add: function (item) {
      if (!item || !item.id) return;
      var items = read(), i = items.findIndex(function (x) { return x.id === item.id; });
      if (i >= 0) items[i] = item; else items.push(item);
      write(items);
    },
    remove: function (id) { write(read().filter(function (x) { return x.id !== id; })); },
    setOption: function (id, key) { write(read().map(function (x) { return x.id === id ? Object.assign({}, x, { option: key }) : x; })); },
    clear: function () { write([]); }
  };
  paint();
  function setup() {
    paint();
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-basket-add]");
      if (!btn) return;
      var item; try { item = JSON.parse(btn.getAttribute("data-basket-add")); } catch (_) { return; }
      if (btn.dataset.inBasket === "true") { location.href = basketHref(); return; }
      item.href = new URL(item.href || location.href, location.href).href;
      var had = read().some(function (x) { return x.id === item.id; });
      window.MYC_BASKET.add(item);
      var opt = (item.options || []).filter(function (o) { return o.key === item.option; })[0];
      toast(item.title + (opt && item.options.length > 1 ? " · " + opt.label : ""), had ? "Updated in your basket" : "Added to your basket");
    });
    window.addEventListener("storage", function (e) { if (e.key === KEY) paint(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
`;

export function renderBasketHead() {
  return `<!-- basket-head -->
  <style id="basket-css">${CSS}  </style>
  <script id="basket-script">${HEAD_SCRIPT}</script>
  <!-- /basket-head -->`;
}

/** Desktop header icon (always visible). */
export function renderBasketLink() {
  return `<!-- basket-link -->
        <a href="basket.html" class="hdr-basket" data-basket-link aria-label="Basket">${svg(ICON_BAG, "")}<span class="hdr-basket-count" data-basket-count aria-hidden="true">0</span></a>
        <!-- /basket-link -->`;
}

/** Phone header icon: shown only when the basket has items. */
export function renderBasketLinkMobile() {
  return `<!-- basket-link-mobile -->
        <a href="basket.html" class="hdr-basket hdr-basket-m" data-basket-link aria-label="Basket">${svg(ICON_BAG, "")}<span class="hdr-basket-count" data-basket-count aria-hidden="true">0</span></a>
        <!-- /basket-link-mobile -->`;
}

export function syncBasketBlocks(source, { strict = true } = {}) {
  const blocks = [
    ["basket-head", renderBasketHead()],
    ["basket-link", renderBasketLink()],
    ["basket-link-mobile", renderBasketLinkMobile()]
  ];
  let out = source;
  for (const [name, html] of blocks) {
    const re = new RegExp(`<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`);
    if (!re.test(out)) { if (strict) throw new Error(`index.html is missing the ${name} markers`); continue; }
    out = out.replace(re, () => html);
  }
  return out;
}

