import type { Arrival } from "./types"

export const arrivals: Arrival[] = [
  {
    id: "harbour",
    name: "Inner Harbour",
    detail: "Coho, Clipper, seaplane, or already in town",
    point: [-123.3699, 48.4222],
    tip: "The Galloping Goose starts at the Johnson Street Bridge, a few minutes from every harbour terminal.",
  },
  {
    id: "swartz-bay",
    name: "Swartz Bay ferry",
    detail: "BC Ferries from Tsawwassen and the Gulf Islands",
    point: [-123.4115, 48.6882],
    tip: "The Lochside Trail starts at the terminal and runs down the peninsula to Victoria.",
  },
  {
    id: "airport",
    name: "Victoria Airport",
    detail: "YYJ, on the Saanich Peninsula",
    point: [-123.4304, 48.6404],
    tip: "Hartland and Partridge Hills are both closer to the airport than downtown is.",
  },
  {
    id: "nanaimo",
    name: "Nanaimo ferry",
    detail: "Departure Bay, then down the island",
    point: [-123.9515, 49.1905],
    tip: "The Cowichan networks are on your way south, so break up the drive with a lap.",
  },
]
