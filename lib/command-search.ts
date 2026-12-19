import { getSessionStatus } from "./time-utils";
import type { Session } from "./types";

export function defaultSessions(sessions: Session[], now: Date) {
  const live = sessions.filter((s) => getSessionStatus(s, now) === "live").slice(0, 6);
  const upcoming = sessions
    .filter((s) => getSessionStatus(s, now) === "upcoming")
    .slice(0, 12 - live.length);
  if (!live.length && !upcoming.length) {
    return { sessions: sessions.slice(0, 12), heading: "Past Sessions" };
  }
  return {
    sessions: [...live, ...upcoming],
    heading: live.length ? "Live & Upcoming" : "Upcoming Sessions",
  };
}

export function moveCommandIndex(index: number, count: number, key: "ArrowUp" | "ArrowDown") {
  if (!count) return 0;
  return key === "ArrowDown" ? Math.min(index + 1, count - 1) : Math.max(index - 1, 0);
}
