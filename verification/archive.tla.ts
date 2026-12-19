import { defaultSessions } from "../lib/command-search";
import { session } from "./fixture";

let minute: number | null = null;
let heading = "";
let count = 0;

export function openSearch(offset: -1 | 0 | 29 | 30) {
  const now = new Date(new Date("2026-02-17T06:30:00.000Z").getTime() + offset * 60000);
  const defaults = defaultSessions([session], now);
  minute = offset;
  heading = defaults.heading;
  count = defaults.sessions.length;
}

export const headingMatchesResults = () =>
  minute === null ||
  (count === 1 &&
    heading ===
      (minute < 0 ? "Upcoming Sessions" : minute < 30 ? "Live & Upcoming" : "Past Sessions"));
