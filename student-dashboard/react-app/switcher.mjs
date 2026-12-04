/**
 * Adds the Dashboard phase switcher (../dashboard_phase_switcher.mjs) to every page of the built React
 * dashboard. Run by react-app/build.mjs and by the site build, so a site build keeps it up to date
 * without rebuilding the app. Does nothing when the dashboard is not built.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DASHBOARD_DIR } from "../../account_menu.mjs";
import { withDashboardSwitcher } from "../dashboard_phase_switcher.mjs";

export function addSwitcherToDashboardBuild(rootDir) {
  const out = join(rootDir, DASHBOARD_DIR);
  if (!existsSync(join(out, "BUILD-INFO.json"))) return;
  for (const file of readdirSync(out, { recursive: true }).filter(f => /(^|[\\/])index\.html$/.test(f))) {
    const path = join(out, file);
    const html = readFileSync(path, "utf8");
    const next = withDashboardSwitcher(html);
    if (next !== html) writeFileSync(path, next);
  }
}
