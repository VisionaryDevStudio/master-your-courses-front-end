/*
 * Signed-in account menu for the site header.
 *
 * Signed out, the header shows "Sign In". Signed in, that spot becomes an account button
 * (initials + first name) that opens a menu: Dashboard, My Courses, Calendar,
 * Billing & Subscription, Settings and Sign Out. The mobile menu and the footer switch the same way.
 *
 * How it works:
 * - renderAccountHead() goes in every page's <head>. It reads the session before the page paints
 *   (no flash of "Sign In"), sets <html data-auth="in">, exposes window.MYC_USER for the trial
 *   checkout, and window.MYC_AUTH.signIn({ name, email, role }) / signOut().
 * - Elements marked data-auth-out show only when signed out; data-auth-in only when signed in.
 * - renderAccountMenu() and renderAccountMobile() are the header and mobile-menu markup.
 *
 * Front-end prototype. DEV: replace the localStorage session with the real auth session
 * (e.g. a /me call or the auth provider's SDK), and point APP_LINKS at the dashboard app.
 */

/* Release phases 1 and 2: the menu opens the student dashboard pages built into this site
 * (student-dashboard/), class "phase-before-3". Phase 3 opens the Phase 3 React dashboard instead
 * (data-phase="3"), built into PHASE3_DASHBOARD_DIR by student-dashboard/phase-3/build.mjs. It has
 * no Billing/Settings pages yet, so only the links with a p3 route show in phase 3.
 * Paths are page IDs from the site root; the build turns them into clean folder links.
 * DEV: at launch, point these at the platform (e.g. https://app.masteryourcourses.com/student/dashboard/). */

export const APP_LINKS = [
  { key: "dashboard", label: "Dashboard", path: "dashboard/index.html", p3: "dashboard/", icon: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>' },
  { key: "courses", label: "My Courses", path: "dashboard/courses.html", icon: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>' },
  { key: "calendar", label: "Calendar", path: "dashboard/calendar.html", p3: "calendar/", icon: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>' },
  { key: "billing", label: "Billing & Subscription", path: "dashboard/billing.html", icon: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>' },
  { key: "settings", label: "Settings", path: "dashboard/settings.html", icon: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>' }
];

const ICON_OUT = '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>';
const svg = (paths, cls = "acct-ico") => `<svg aria-hidden="true" class="lucide ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const appHref = l => l.path;
/** The phase 1-2 dashboard is not part of phase 3: the release-phase styles hide this class when P3 is selected. */
export const DASHBOARD_PHASES_CLASS = "phase-before-3";
/** Where the Phase 3 dashboard is built, from the site root. DEV: when it has its own address, use that. */
export const PHASE3_DASHBOARD_DIR = "dashboard-phase-3/";
const P3_LINKS = APP_LINKS.filter(l => l.p3).map(l => ({ ...l, p3: PHASE3_DASHBOARD_DIR + l.p3 }));

const CSS = `
    html:not([data-auth="in"]) [data-auth-in], html[data-auth="in"] [data-auth-out] { display: none !important; }
    .acct { position: relative; }
    .acct-trigger {
      display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.5rem; padding: 0.375rem 0.25rem;
      border: 0; border-radius: 999px; background: none;
      color: hsl(var(--muted-foreground)); font: inherit; font-size: 0.875rem; font-weight: 700; white-space: nowrap; cursor: pointer;
      transition: color 150ms ease;
    }
    @media (hover: hover) { .acct-trigger:hover { color: hsl(var(--foreground)); } }
    .acct-trigger[aria-expanded="true"] { color: hsl(var(--foreground)); }
    .acct-trigger:focus-visible, .acct-item:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    .acct-first { max-width: 7.5rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-chev { width: 0.875rem; height: 0.875rem; margin-left: -0.1rem; transition: transform 150ms ease; }
    .acct-trigger[aria-expanded="true"] .acct-chev { transform: rotate(180deg); }
    .acct-avatar {
      flex: none; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 999px;
      background: rgb(var(--color-brand) / 0.12); color: rgb(var(--color-brand));
      font-size: 0.75rem; font-weight: 800; letter-spacing: 0.02em; line-height: 1;
    }
    .acct-trigger .acct-avatar { width: 1.75rem; height: 1.75rem; font-size: 0.6875rem; }
    .acct-avatar-lg { width: 2.5rem; height: 2.5rem; font-size: 0.875rem; }
    .acct-panel {
      position: absolute; top: calc(100% + 0.6rem); right: 0; z-index: 60; width: 17.5rem; padding: 0.5rem;
      border: 1px solid hsl(var(--border)); border-radius: 1.25rem; background: hsl(var(--background));
      color: hsl(var(--foreground)); box-shadow: 0 24px 60px rgb(15 23 42 / 0.18); text-align: left;
    }
    .dark .acct-panel { box-shadow: 0 24px 60px rgb(0 0 0 / 0.5); }
    .acct-panel[hidden] { display: none; }
    .acct-who { display: flex; align-items: center; gap: 0.75rem; padding: 0.6rem 0.6rem 0.85rem; margin-bottom: 0.35rem; border-bottom: 1px solid hsl(var(--border)); }
    .acct-who-text { min-width: 0; }
    .acct-name { display: block; font-size: 0.9rem; font-weight: 800; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-email { display: block; margin-top: 0.1rem; font-size: 0.8rem; color: hsl(var(--muted-foreground)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-role { display: inline-block; margin-top: 0.35rem; padding: 0.1rem 0.5rem; border-radius: 999px; background: rgb(var(--color-brand) / 0.1); color: rgb(var(--color-brand)); font-size: 0.7rem; font-weight: 800; }
    .acct-role:empty { display: none; }
    .acct-list { list-style: none; margin: 0; padding: 0; }
    .acct-item {
      display: flex; align-items: center; gap: 0.75rem; width: 100%; min-height: 2.75rem; padding: 0 0.6rem; border: 0; border-radius: 0.75rem;
      background: none; color: hsl(var(--foreground)); font: inherit; font-size: 0.875rem; font-weight: 700; text-align: left; text-decoration: none; cursor: pointer;
    }
    @media (hover: hover) { .acct-item:hover { background: hsl(var(--muted)); } }
    .acct-item:focus-visible { outline-offset: -2px; }
    .acct-ico { flex: none; width: 1.1rem; height: 1.1rem; color: hsl(var(--muted-foreground)); }
    .acct-sep { height: 1px; margin: 0.35rem 0; background: hsl(var(--border)); }
    .acct-out, .acct-out .acct-ico { color: hsl(var(--muted-foreground)); }
    @media (hover: hover) { .acct-out:hover, .acct-out:hover .acct-ico { color: hsl(var(--foreground)); } }
    .acct-m-trigger .acct-avatar { width: 2.25rem; height: 2.25rem; }
`;

/* Runs in <head>, before the body paints. No template literals inside (kept literal). */
const HEAD_SCRIPT = String.raw`
(function () {
  var KEY = "myc_account";
  function read() {
    try { var u = JSON.parse(localStorage.getItem(KEY) || "null"); return u && u.email ? u : null; } catch (_) { return null; }
  }
  function nameFromEmail(email) {
    return String(email).split("@")[0].split(/[._-]+/).filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(" ");
  }
  function initials(name) {
    var p = String(name).trim().split(/\s+/);
    return ((p[0] || "").charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : "")).toUpperCase() || "?";
  }
  function paint() {
    var u = read();
    document.documentElement.dataset.auth = u ? "in" : "out";
    window.MYC_USER = u;
    if (!u || !document.body) return;
    var name = u.name || nameFromEmail(u.email);
    var role = u.role === "parent" ? "Parent account" : u.role === "student" ? "Student account" : "";
    document.querySelectorAll("[data-acct-name]").forEach(function (el) { el.textContent = name; });
    document.querySelectorAll("[data-acct-first]").forEach(function (el) { el.textContent = name.split(" ")[0]; });
    document.querySelectorAll("[data-acct-email]").forEach(function (el) { el.textContent = u.email; });
    document.querySelectorAll("[data-acct-initials]").forEach(function (el) { el.textContent = initials(name); });
    document.querySelectorAll("[data-acct-role]").forEach(function (el) { el.textContent = role; });
  }
  window.MYC_AUTH = {
    // DEV: replace with the real auth provider. Called by the login, signup and trial forms.
    signIn: function (user) {
      if (!user || !user.email) return;
      var prev = read() || {};
      var next = { email: String(user.email).trim(), name: String(user.name || (prev.email === user.email ? prev.name : "") || "").trim(), role: user.role || (prev.email === user.email ? prev.role : "") || "" };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (_) {}
      paint();
    },
    signOut: function () {
      try { localStorage.removeItem(KEY); } catch (_) {}
      paint();
    },
    user: read
  };
  paint();

  function setup() {
    paint();
    document.querySelectorAll("[data-acct]").forEach(function (root) {
      var btn = root.querySelector("[data-acct-trigger]");
      var panel = root.querySelector("[data-acct-panel]");
      if (!btn || !panel) return;
      var items = function () { return Array.prototype.slice.call(panel.querySelectorAll(".acct-item")); };
      function open(focusFirst) {
        panel.hidden = false; btn.setAttribute("aria-expanded", "true");
        if (focusFirst) items()[0].focus();
      }
      function close(returnFocus) {
        if (panel.hidden) return;
        panel.hidden = true; btn.setAttribute("aria-expanded", "false");
        if (returnFocus) btn.focus();
      }
      btn.addEventListener("click", function () { panel.hidden ? open(false) : close(false); });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(true); }
      });
      panel.addEventListener("keydown", function (e) {
        var list = items(), i = list.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
        else if (e.key === "Home") { e.preventDefault(); list[0].focus(); }
        else if (e.key === "End") { e.preventDefault(); list[list.length - 1].focus(); }
        else if (e.key === "Tab") { close(false); }
      });
      document.addEventListener("click", function (e) { if (!root.contains(e.target)) close(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { e.preventDefault(); close(true); } });
    });
    document.addEventListener("click", function (e) {
      var out = e.target.closest && e.target.closest("[data-acct-signout]");
      if (!out) return;
      e.preventDefault();
      window.MYC_AUTH.signOut();
      var menu = document.getElementById("mobile-nav-menu");
      if (menu && menu.hidePopover) { try { menu.hidePopover(); } catch (_) {} }
      document.querySelectorAll("[data-acct-panel]").forEach(function (p) { p.hidden = true; });
      document.querySelectorAll("[data-acct-trigger]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    });
    window.addEventListener("storage", function (e) { if (e.key === KEY) paint(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
`;

/** <head> block: hide/show rules, menu styles, session reader and window.MYC_AUTH. */
export function renderAccountHead() {
  return `<!-- account-head -->
  <style id="account-menu-css">${CSS}  </style>
  <script id="account-menu-script">${HEAD_SCRIPT}</script>
  <!-- /account-head -->`;
}

function whoBlock(avatarCls) {
  return `<div class="acct-who">
              <span class="acct-avatar ${avatarCls}" data-acct-initials aria-hidden="true"></span>
              <span class="acct-who-text"><span class="acct-name" data-acct-name></span><span class="acct-email" data-acct-email></span><span class="acct-role" data-acct-role></span></span>
            </div>`;
}

function linkItems(itemAttrs = "") {
  const item = (l, li, href) => `<li ${li}><a class="acct-item" href="${esc(href)}" data-app-link="${l.key}"${itemAttrs}>${svg(l.icon)}<span>${esc(l.label)}</span></a></li>`;
  return [...APP_LINKS.map(l => item(l, `class="${DASHBOARD_PHASES_CLASS}"`, appHref(l))),
    ...P3_LINKS.map(l => item(l, 'data-phase="3"', l.p3))].join("\n              ");
}

/** Desktop header: sits where "Sign In" is. Shown only when signed in. */
export function renderAccountMenu() {
  return `<!-- account-menu -->
        <div class="acct" data-acct data-auth-in>
          <button type="button" class="acct-trigger" data-acct-trigger aria-haspopup="true" aria-expanded="false" aria-controls="account-menu-panel">
            <span class="acct-avatar" data-acct-initials aria-hidden="true"></span>
            <span class="acct-first" data-acct-first></span>
            <span class="sr-only">, account menu</span>
            ${svg('<path d="m6 9 6 6 6-6"/>', "acct-chev")}
          </button>
          <div class="acct-panel" id="account-menu-panel" data-acct-panel hidden>
            ${whoBlock("acct-avatar-lg")}
            <ul class="acct-list">
              ${linkItems()}
            </ul>
            <div class="acct-sep" aria-hidden="true"></div>
            <button type="button" class="acct-item acct-out" data-acct-signout>${svg(ICON_OUT)}<span>Sign Out</span></button>
          </div>
        </div>
        <!-- /account-menu -->`;
}

/** Mobile menu: one compact row at the top that expands like the program rows. Shown only when signed in. */
export function renderAccountMobile() {
  const sub = "block px-2.5 py-1 rounded-lg text-foreground hover:bg-muted";
  const links = APP_LINKS.map((l, i) => i === 0
    ? `<li class="${DASHBOARD_PHASES_CLASS}"><a href="${esc(appHref(l))}" data-app-link="${l.key}" class="block px-2.5 py-1.5 rounded-lg font-bold text-brand hover:bg-muted">Go to ${esc(l.label)} &rarr;</a></li>`
    : `<li class="${DASHBOARD_PHASES_CLASS}"><a href="${esc(appHref(l))}" data-app-link="${l.key}" class="${sub}">${esc(l.label)}</a></li>`)
    .concat(P3_LINKS.map((l, i) => `<li data-phase="3"><a href="${esc(l.p3)}" data-app-link="${l.key}" class="${i === 0 ? "block px-2.5 py-1.5 rounded-lg font-bold text-brand hover:bg-muted" : sub}">${i === 0 ? "Go to " : ""}${esc(l.label)}${i === 0 ? " &rarr;" : ""}</a></li>`)).join("\n                ");
  return `<!-- account-mobile -->
            <li class="acct-m" data-auth-in>
              <button type="button" class="mobile-submenu-trigger acct-m-trigger w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-muted transition-colors text-left" aria-expanded="false" aria-controls="mobile-sub-account">
                <span class="flex items-center gap-2.5 min-w-0">
                  <span class="acct-avatar" data-acct-initials aria-hidden="true"></span>
                  <span class="min-w-0"><span class="block text-sm font-bold text-foreground truncate" data-acct-name></span><span class="block text-[11px] text-muted-foreground truncate" data-acct-email></span></span>
                </span>
                <span class="sr-only">, account</span>
                <svg aria-hidden="true" class="lucide mobile-submenu-chevron w-4 h-4 shrink-0 text-muted-foreground transition-transform" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <ul id="mobile-sub-account" hidden class="pl-3 pr-1 py-1 space-y-1 border-l-2 border-indigo-500/30 ml-3 my-1 text-xs">
                ${links}
                <li><button type="button" data-acct-signout class="block w-full px-2.5 py-1 rounded-lg text-left text-muted-foreground hover:bg-muted">Sign Out</button></li>
              </ul>
            </li>
            <li data-auth-in aria-hidden="true" class="my-1 border-t border-border"></li>
            <!-- /account-mobile -->`;
}

/** Keeps index.html's hand-written copy of each block in sync with this module. */
export function syncAccountBlocks(source, { strict = true } = {}) {
  const blocks = [
    ["account-head", renderAccountHead()],
    ["account-menu", renderAccountMenu()],
    ["account-mobile", renderAccountMobile()]
  ];
  let out = source;
  for (const [name, html] of blocks) {
    const re = new RegExp(`<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`);
    if (!re.test(out)) { if (strict) throw new Error(`index.html is missing the ${name} markers`); continue; }
    out = out.replace(re, () => html);
  }
  return out;
}
