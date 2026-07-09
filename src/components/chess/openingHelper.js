import { openings } from "./openingNames";

export function getOpening(history) {
  const moves = history
    .map((m) => m.san)
    .join(" ");

  for (const key in openings) {
    if (moves.startsWith(key))
      return openings[key];
  }

  return "Unknown Opening";
}