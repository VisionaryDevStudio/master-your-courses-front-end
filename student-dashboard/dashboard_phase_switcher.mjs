/**
 * The Dashboard phase switcher shown inside the React dashboard (the public pages have their own copy
 * next to the Public Pages switcher, in index.html). Same look and the same saved setting
 * (localStorage "myc_dashboard_phase"), so the choice follows the visitor between the site and the dashboard.
 *
 * Dashboard phases are stages of the one React dashboard (P1 now, P2 next, P3 final). The switcher does
 * not change pages; it publishes the phase for the app to read:
 *   - <html data-dashboard-phase="1|2|3">
 *   - localStorage "myc_dashboard_phase"
 *   - a "myc:dashboardphasechange" event on window, detail { phase: "1"|"2"|"3" }
 * Elements marked data-dash-phase="2" or "3" are hidden until that phase is picked (CSS below), so the
 * developer can gate later-phase features without code. See react-app/README.md#phases.
 *
 * Self-contained (inline CSS with its own ids) so the app's styles don't change it.
 * DEV: internal preview tool; remove before launch along with the public switcher.
 */

export const SWITCHER_START = "<!-- Dashboard Phase Switcher -->";
export const SWITCHER_END = "<!-- /Dashboard Phase Switcher -->";

/** Sets data-dashboard-phase before the app paints, so later-phase items never flash. Goes in <head>. */
function headScript() {
  return `<script id="mdps-init">
(function () {
  var p = "1";
  try {
    var url = new URLSearchParams(location.search).get("dashboard-phase");
    if (url === "1" || url === "2" || url === "3") { p = url; localStorage.setItem("myc_dashboard_phase", p); }
    else { var s = localStorage.getItem("myc_dashboard_phase"); if (s === "1" || s === "2" || s === "3") p = s; }
  } catch (_) {}
  document.documentElement.dataset.dashboardPhase = p;
})();
</script>
<style id="mdps-gate">
  html[data-dashboard-phase="1"] :is([data-dash-phase="2"], [data-dash-phase="3"]),
  html[data-dashboard-phase="2"] [data-dash-phase="3"],
  html[data-dashboard-phase="3"] .dash-phase-before-3 { display: none !important; }
</style>`;
}

function dock() {
  const btn = (n, sub, title) => `<button type="button" class="mdps-btn" data-mdps-phase="${n}" aria-pressed="false" title="${title}"><span class="mdps-dot mdps-dot-${n}" aria-hidden="true"></span><span>P${n}</span><span class="mdps-sub">&middot; ${sub}</span></button>`;
  return `<style id="mdps-style">
  #mdps{position:fixed;left:16px;bottom:20px;z-index:2147483000;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  #mdps .mdps-bar{display:inline-flex;align-items:center;gap:4px;padding:5px;border-radius:9999px;background:rgb(255 255 255/.96);border:1px solid rgb(203 213 225/.95);box-shadow:0 4px 12px -2px rgb(15 23 42/.08),0 20px 44px -10px rgb(15 23 42/.2);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
  #mdps .mdps-bar[hidden]{display:none}
  #mdps .mdps-badge{padding:0 7px 0 10px;font:800 11px/1 Outfit,Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#475569;white-space:nowrap;user-select:none}
  #mdps .mdps-sep{align-self:stretch;margin:5px 2px;border-left:1px solid rgb(203 213 225/.95)}
  #mdps .mdps-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:32px;min-height:32px;padding:6px 11px;margin:0;border-radius:9999px;border:1px solid transparent;background:transparent;color:#475569;font:700 12px/1 Outfit,Inter,sans-serif;white-space:nowrap;cursor:pointer;transition:background-color 150ms ease,color 150ms ease}
  #mdps .mdps-icon{padding:6px 7px}
  #mdps .mdps-btn:hover:not([aria-pressed="true"]){background:rgb(148 163 184/.14);color:#0f172a}
  #mdps .mdps-btn:focus-visible{outline:2.5px solid #6366f1;outline-offset:2px}
  #mdps .mdps-btn[aria-pressed="true"]{background:#4f46e5;border-color:#4338ca;color:#fff;box-shadow:0 2px 10px -1px rgb(79 70 229/.45)}
  #mdps .mdps-sub{font-size:11px;font-weight:600;opacity:.78}
  #mdps .mdps-dot{width:7px;height:7px;border-radius:9999px;flex-shrink:0}
  #mdps .mdps-dot-1{background:#10b981}#mdps .mdps-dot-2{background:#f59e0b}#mdps .mdps-dot-3{background:#8b5cf6}
  #mdps .mdps-btn[aria-pressed="true"] .mdps-dot{background:#fff}
  #mdps svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  #mdps .mdps-status{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  @media (max-width:639px){#mdps{left:12px;bottom:12px}#mdps .mdps-sub{display:none}#mdps .mdps-badge{padding:0 3px 0 8px;font-size:10px}}
  @media (prefers-reduced-motion:reduce){#mdps .mdps-btn{transition:none}}
</style>
<div id="mdps">
  <p class="mdps-status" role="status"></p>
  <div class="mdps-bar" data-mdps-bar role="toolbar" aria-label="Dashboard phase preview">
    <span class="mdps-badge">Dashboard</span>
    <div role="group" aria-label="Select dashboard phase" style="display:inline-flex;gap:3px">
      ${btn(1, "Now", "Dashboard: Phase 1 — launch")}
      ${btn(2, "Next", "Dashboard: Phase 2 — what’s next")}
      ${btn(3, "Final", "Dashboard: Phase 3 — final full vision")}
    </div>
    <span class="mdps-sep" aria-hidden="true"></span>
    <button type="button" class="mdps-btn mdps-icon" data-mdps-min aria-label="Minimize dashboard phase switcher" title="Minimize dashboard phase switcher"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
  </div>
  <button type="button" class="mdps-bar mdps-btn" data-mdps-pill hidden aria-label="Expand dashboard phase switcher" title="Expand dashboard phase switcher"><span class="mdps-dot" data-mdps-pill-dot aria-hidden="true"></span><span data-mdps-pill-label>Dashboard</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
</div>
<script id="mdps-script">
(function () {
  var root = document.getElementById("mdps");
  if (!root) return;
  var html = document.documentElement;
  var KEY = "myc_dashboard_phase", MIN_KEY = "myc_dashboard_switcher_minimized";
  var bar = root.querySelector("[data-mdps-bar]"), pill = root.querySelector("[data-mdps-pill]");
  var status = root.querySelector(".mdps-status");
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-mdps-phase]"));
  function valid(p) { return p === "1" || p === "2" || p === "3"; }
  function get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

  function sync() {
    var phase = html.dataset.dashboardPhase || "1";
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mdps-phase") === phase)); });
    root.querySelector("[data-mdps-pill-dot]").className = "mdps-dot mdps-dot-" + phase;
    root.querySelector("[data-mdps-pill-label]").textContent = "Dashboard P" + phase;
  }
  function setPhase(phase, save) {
    if (!valid(phase)) return;
    html.dataset.dashboardPhase = phase;
    if (save) set(KEY, phase);
    sync();
    window.dispatchEvent(new CustomEvent("myc:dashboardphasechange", { detail: { phase: phase } }));
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      setPhase(b.getAttribute("data-mdps-phase"), true);
      if (status) status.textContent = "Dashboard: Phase " + b.getAttribute("data-mdps-phase");
    });
  });
  // Another tab (or the public pages) changed it.
  window.addEventListener("storage", function (e) { if (e.key === KEY && valid(e.newValue)) setPhase(e.newValue, false); });

  function setMin(min, focus) {
    bar.hidden = min; pill.hidden = !min;
    set(MIN_KEY, String(min));
    if (focus) (min ? pill : (buttons.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0] || buttons[0])).focus();
  }
  root.querySelector("[data-mdps-min]").addEventListener("click", function () { setMin(true, true); });
  pill.addEventListener("click", function () { setMin(false, true); });
  if (get(MIN_KEY) === "true") setMin(true, false);
  sync();
})();
</script>`;
}

/** Replaces the block between start/end markers, or inserts it before `anchor`. */
function putBlock(html, start, end, block, anchor) {
  const at = html.indexOf(start);
  if (at >= 0) return html.slice(0, at) + block + html.slice(html.indexOf(end, at) + end.length);
  return html.replace(anchor, m => `${block}\n${m}`);
}

/** Adds the switcher to a dashboard page (or refreshes the one already there). */
export function withDashboardSwitcher(html) {
  const HEAD_START = "<!-- Dashboard Phase Head -->", HEAD_END = "<!-- /Dashboard Phase Head -->";
  html = putBlock(html, HEAD_START, HEAD_END, `${HEAD_START}\n${headScript()}\n${HEAD_END}`, /<\/head>/);
  return putBlock(html, SWITCHER_START, SWITCHER_END, `${SWITCHER_START}\n${dock()}\n${SWITCHER_END}`, /<\/body>(?![\s\S]*<\/body>)/);
}
