import type { Exhibitor, ExhibitorFilterState } from "./types";

export function exhibitorHall(raw: string) {
  return raw && raw !== "NA" ? raw : "Unassigned";
}

export function formatHall(raw: string) {
  const hall = exhibitorHall(raw);
  return hall === "Unassigned" ? hall : `Hall ${hall}`;
}

export function filterExhibitors(
  exhibitors: Exhibitor[],
  filters: ExhibitorFilterState,
): Exhibitor[] {
  return exhibitors.filter((ex) => {
    if (filters.hall && exhibitorHall(ex.hall_number) !== filters.hall) return false;

    if (filters.tag && ex.tag !== filters.tag) {
      return false;
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (!ex.exhibitor.toLowerCase().includes(q)) return false;
    }

    return true;
  });
}

export const DEFAULT_EXHIBITOR_FILTERS: ExhibitorFilterState = {
  query: "",
  tag: "",
  hall: "",
};
