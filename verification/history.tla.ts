import type { AppView } from "../lib/types";

// Two same-document destinations, both with #agenda. Observe settled effects.
let screen: AppView = "sessions";
let address: AppView = "sessions";
let fragment = "#agenda";
let showPast = true;

// useFilters changes URL.search on the current URL, leaving URL.hash intact.
export function togglePast() {
  if (screen !== "sessions") return;
  showPast = !showPast;
}

export function switchView() {
  screen = screen === "sessions" ? "exhibitors" : "sessions";
  address = screen;
}

export function popState(target: AppView) {
  address = target;
  fragment = "#agenda";
  screen = address;
  showPast = true;
}

export const screenMatchesAddress = () => screen === address;

/** @always */
export const retainsFragment = (before: { fragment: string }) =>
  before.fragment !== "#agenda" || fragment === "#agenda";
