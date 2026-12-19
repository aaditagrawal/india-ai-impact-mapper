import { moveCommandIndex } from "../lib/command-search";

// Result counts in the bundled schedule. Model one open palette, starting at "korea".
const counts = { korea: 2, nepal: 2, farming: 1, zzzz: 0 };
let query: keyof typeof counts = "korea";
let index = 0;

export function typeQuery(text: keyof typeof counts) {
  // CommandSearch.changeQuery batches these two state updates.
  query = text;
  index = 0;
}

export function press(key: "ArrowDown" | "ArrowUp") {
  index = moveCommandIndex(index, counts[query], key);
}

export const validSelection = () =>
  counts[query] === 0 ? index === 0 : index >= 0 && index < counts[query];

/** @always */
export const newQueryStartsAtTop = (before: { query: string }) =>
  before.query === query || index === 0;
