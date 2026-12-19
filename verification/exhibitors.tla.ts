import { hallNumberToZone, zoneToHallNumber } from "../lib/auditorium-map";
import { DEFAULT_EXHIBITOR_FILTERS, filterExhibitors, formatHall } from "../lib/exhibitor-filters";

let hall = "";
let label = "Unassigned";

export function readExhibitor(
  value: "" | "NA" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "14",
) {
  hall = value;
  label = formatHall(value);
}

export function hallMatchesDirectory() {
  const zone = hallNumberToZone(hall);
  const unassigned = hall === "" || hall === "NA";
  const exhibitor = {
    sno: 1,
    exhibitor: "AI",
    booth_number: "",
    hall_number: hall,
    tag: "Startup",
  };
  const filters = { ...DEFAULT_EXHIBITOR_FILTERS, hall: unassigned ? "Unassigned" : hall };
  return (
    filterExhibitors([exhibitor], filters).length === 1 &&
    (unassigned
      ? zone === null && label === "Unassigned"
      : zone !== null && zoneToHallNumber(zone) === hall && label === `Hall ${hall}`)
  );
}
