// One session search box. Its 300 ms timer can fire before or after history traversal.
let query = "";
let pending = false;
let restored = false;

export function typeNepal() {
  if (query === "nepal") return;
  pending = true;
  restored = false;
}

export function popState() {
  // FiltersBar cancels only when filters.query differs from lastSentRef.current.
  if (query !== "") pending = false;
  query = "";
  restored = true;
}

export function timeout() {
  if (!pending) return;
  pending = false;
  query = "nepal";
}

export const navigationWinsOverDraft = () => !restored || query === "";
