import { normalizeAuditorium } from "../lib/auditorium-map";
import type { VenueZone } from "../lib/types";

// Independent of the parser. Retreat Lounge has no corresponding map zone.
export const scheduleZones = {
  "": null,
  Amphitheater: "amphitheatre",
  Amphitheatre: "amphitheatre",
  "Chanakya Auditorium": "ssb-chanakya",
  "Hall No. 3 First Floor - Conference Room 4": "expo-hall-3",
  "Hall No. 3 First Floor - Session Hall 4": "expo-hall-3",
  "Hall No. 4 First Floor - Conference Room 2": "expo-hall-4",
  "Hall No. 4 First Floor - Conference Room 2 ": "expo-hall-4",
  "Hall No. 4 First Floor - Conference Room 3": "expo-hall-4",
  "Hall No. 5 First Floor - Conference Room 1": "expo-hall-5",
  "L1 MR 8 and L2 Foyer": "l1-mr-8",
  "L1 Meeting Room 10": "l1-mr-10",
  "L1 Meeting Room 15": "l1-mr-15",
  "L1 Meeting Room 16": "l1-mr-16",
  "L1 Meeting Room 18": "l1-mr-18",
  "L1 Meeting Room 6": "l1-mr-6",
  "L1 Meeting Room 7": "l1-mr-7",
  "L1 Meeting Room 8 ": "l1-mr-8",
  "L1 Meeting Room No. 10": "l1-mr-10",
  "L1 Meeting Room No. 14": "l1-mr-14",
  "L1 Meeting Room No. 15": "l1-mr-15",
  "L1 Meeting Room No. 16": "l1-mr-16",
  "L1 Meeting Room No. 17": "l1-mr-17",
  "L1 Meeting Room No. 18": "l1-mr-18",
  "L1 Meeting Room No. 19": "l1-mr-19",
  "L1 Meeting Room No. 6": "l1-mr-6",
  "L1 Meeting Room No. 7": "l1-mr-7",
  "L1 Meeting Room No. 8": "l1-mr-8",
  "L1 Meeting Room No. 9": "l1-mr-9",
  "L1 Meeting Room. 19": "l1-mr-19",
  "L2 Audi 1": "l2-audi-1",
  "L2 Audi 2": "l2-audi-2",
  "L2 Audi II ": "l2-audi-2",
  "L2 Summit Room": "l2-summit-room",
  "L3 Plenary Hall": "l3-plenary",
  "Meeting Room 7, Level 1": "l1-mr-7",
  "Nalanda Banquet": "ssb-nalanda",
  "Plenary Hall - A": "plenary-hall-a",
  "Plenary Hall - B": "plenary-hall-b",
  "Plenary Hall B": "plenary-hall-b",
  "Plenary Hall, Level 3": "l3-plenary",
  "Retreat Lounge": null,
  "Room number 7 (200pax)": "l1-mr-7",
  "Shakuntalam Banquet": "ssb-shakuntalam",
  "West Wing Room 4 A": "west-wing",
  "West Wing Room 4 B": "west-wing",
  "West Wing Room No. 6": "west-wing",
} satisfies Record<string, VenueZone | null>;

let auditorium: keyof typeof scheduleZones = "";
let zone: VenueZone | null = null;

export function readSession(name: keyof typeof scheduleZones) {
  if (auditorium !== "") return;
  auditorium = name;
  zone = normalizeAuditorium(name);
}

export const mappedToScheduledRoom = () => zone === scheduleZones[auditorium];
