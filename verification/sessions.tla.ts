import { DEFAULT_FILTERS, filterSessions } from "../lib/filters";
import { getSessionStatus, getTimeSlot } from "../lib/time-utils";
import { session } from "./fixture";

let minute = -1;
let showPast = true;
let query = "";

export function tick(offset: -1 | 0 | 29 | 30 | 59 | 60) {
  if (offset > minute) minute = offset;
}

export function togglePast() {
  showPast = !showPast;
}

export function search(text: "" | "ai" | "ADA" | "sci" | "absent") {
  query = text;
}

// Noon IST is 06:30 UTC. Test both explicit and implied end boundaries.
const clock = () => new Date(new Date("2026-02-17T06:30:00.000Z").getTime() + minute * 60000);

export function statusMatchesInterval() {
  const now = clock();
  return (
    getSessionStatus(session, now) === (minute < 0 ? "upcoming" : minute < 30 ? "live" : "past") &&
    getSessionStatus({ ...session, endTime: null }, now) ===
      (minute < 0 ? "upcoming" : minute < 60 ? "live" : "past")
  );
}

export function filterMatchesSession() {
  const filters = {
    ...DEFAULT_FILTERS,
    query,
    showPast,
    tag: "Research",
    zone: "l2-audi-2" as const,
  };
  const matches = filterSessions([session], filters, clock());
  return (matches.length === 1) === (query !== "absent" && (showPast || minute < 30));
}

export const slotBoundaries = () =>
  getTimeSlot({ ...session, startTime: "11:59:00.000" }) === "morning" &&
  getTimeSlot(session) === "afternoon" &&
  getTimeSlot({ ...session, startTime: "16:59:00.000" }) === "afternoon" &&
  getTimeSlot({ ...session, startTime: "17:00:00.000" }) === "evening";
