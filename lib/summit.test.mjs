import { test } from "node:test";
import assert from "node:assert/strict";
import data from "../data/india_ai_impact_summit_2026_sessions.json" with { type: "json" };
import exhibitors from "../data/exhibitors.json" with { type: "json" };
import { scheduleZones } from "../verification/venues.tla.ts";
import { DEFAULT_FILTERS, filterSessions } from "./filters.ts";
import { DEFAULT_EXHIBITOR_FILTERS, filterExhibitors, formatHall } from "./exhibitor-filters.ts";
import { defaultSessions, moveCommandIndex } from "./command-search.ts";
import { ALL_ZONES, hallNumberToZone, normalizeAuditorium } from "./auditorium-map.ts";

const afterSummit = new Date("2026-02-21T00:00:00Z");

test("each session appears in its scheduled map zone and no other", () => {
  for (const session of data.sessions) {
    assert.equal(
      normalizeAuditorium(session.auditorium),
      scheduleZones[session.auditorium],
      `Session ${session.id}`,
    );
  }
  for (const zone of ALL_ZONES) {
    const expected = data.sessions.filter((s) => scheduleZones[s.auditorium] === zone);
    const actual = filterSessions(data.sessions, { ...DEFAULT_FILTERS, zone }, afterSummit);
    assert.deepEqual(
      actual.map((s) => s.id),
      expected.map((s) => s.id),
      zone,
    );
  }
});

test("hall numbers take precedence over room numbers, including two digits", () => {
  assert.equal(normalizeAuditorium("Hall No. 14 - Room 3"), "expo-hall-14");
  assert.equal(normalizeAuditorium("Hall No. 13 - Room 4"), null);
  assert.equal(normalizeAuditorium("Hall No. 5 - Room 3"), "expo-hall-5");
});

test("unassigned exhibitors have no zone or numbered hall label", () => {
  const unassigned = filterExhibitors(exhibitors, {
    ...DEFAULT_EXHIBITOR_FILTERS,
    hall: "Unassigned",
  });
  assert.ok(unassigned.some((ex) => ex.hall_number === "NA"));
  for (const { hall_number } of unassigned) {
    assert.equal(hallNumberToZone(hall_number), null);
    assert.equal(formatHall(hall_number), "Unassigned");
  }
  assert.equal(formatHall("14"), "Hall 14");
});

test("after the summit the default palette labels its archive as past", () => {
  const result = defaultSessions(data.sessions, afterSummit);
  assert.equal(result.heading, "Past Sessions");
  assert.deepEqual(result.sessions, data.sessions.slice(0, 12));
});

test("keyboard navigation clamps to a valid index or zero for an empty list", () => {
  for (const count of [0, 1, 2, 12, 20]) {
    const last = Math.max(count - 1, 0);
    assert.equal(moveCommandIndex(0, count, "ArrowUp"), 0);
    assert.equal(moveCommandIndex(last, count, "ArrowDown"), last);
    if (count > 1) {
      assert.equal(moveCommandIndex(0, count, "ArrowDown"), 1);
      assert.equal(moveCommandIndex(last, count, "ArrowUp"), last - 1);
    }
  }
});
