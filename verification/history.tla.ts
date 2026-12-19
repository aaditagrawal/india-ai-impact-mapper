import type { AppView } from "../lib/types";

// Two same-document destinations, both with #agenda. Observe settled effects.
let screen: AppView = "sessions";
let address: AppView = "sessions";
let fragment = "#agenda";
let showPast = true;

// useFilters writes a search-only URL after edits and popstate.
export function togglePast() {
  if (screen !== "sessions") return;
  showPast = !showPast;
  fragment = "";
}

export function switchView() {
  screen = screen === "sessions" ? "exhibitors" : "sessions";
  address = screen;
  fragment = "";
}

export function popState(target: AppView) {
  address = target;
  showPast = true;
  // SummitApp reads view only at mount. The filter effect preserves the URL's view.
  fragment = "";
}

export const screenMatchesAddress = () => screen === address;

/** @always */
export const retainsFragment = (before: { fragment: string }) =>
  before.fragment !== "#agenda" || fragment === "#agenda";
