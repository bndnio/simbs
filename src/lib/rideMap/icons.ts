import type { PlaceCategory, TravelMode } from "./types"

/** Stroked paths on a 24 by 24 grid */
export const placeIcons: Record<PlaceCategory, string> = {
  shop: "M14.5 6.5a4 4 0 0 1 5-3.8l-2.6 2.7.4 2 2 .4 2.6-2.6a4 4 0 0 1-5.4 5L8 18.7A2.3 2.3 0 0 1 4.7 15.5L14.5 6.5",
  food: "M5 7h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM16 10h2.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H16M5 7a2.5 2.5 0 0 1 3-3 3 3 0 0 1 5.5 0A2.5 2.5 0 0 1 16 7M8.7 11v5M12.3 11v5",
  swim: "M3 17c1.5 0 1.5-1.2 3-1.2S7.5 17 9 17s1.5-1.2 3-1.2S13.5 17 15 17s1.5-1.2 3-1.2S19.5 17 21 17M3 21c1.5 0 1.5-1.2 3-1.2S7.5 21 9 21s1.5-1.2 3-1.2S13.5 21 15 21s1.5-1.2 3-1.2S19.5 21 21 21M5 13l6-4.5L8.5 5 14 4M11 8.5l4 4M17.5 8.2a1.8 1.8 0 1 0 0-.1",
  lookout: "M2 20 9 7l4 7 2.5-4L22 20zM9 7V2.5M9 2.5l5 1.5-5 1.5",
  camp: "M12 4 3 20h18zM12 11l-4.5 9M12 11l4.5 9M10.5 2l3 4M13.5 2l-3 4",
  skills:
    "M2 18c3 0 3-7 6-7s3 7 6 7 3-10 8-10M2 21h20M8 5.5a1.8 1.8 0 1 0 0-.1",
}

export const placeNames: Record<PlaceCategory, string> = {
  shop: "Bike shops",
  food: "Après",
  swim: "Swimming",
  lookout: "Lookouts",
  camp: "Camping",
  skills: "Pump tracks",
}

export const placeCategories = Object.keys(placeNames) as PlaceCategory[]

export const travelIcons: Record<TravelMode, string> = {
  bike: "M1.5 16.5a4 4 0 1 0 8 0 4 4 0 1 0-8 0M14.5 16.5a4 4 0 1 0 8 0 4 4 0 1 0-8 0M5.5 16.5 9.5 9H16l2.5 7.5M9.5 9l3 7.5L16 9l-1-3.5h3M7.5 6.5h3.5",
  bus: "M5 4h14v13H5zM5 11h14M7.5 17v3M16.5 17v3M8 14.2h.1M16 14.2h.1M9 7h6",
  car: "M3 16v-3.5l3-1.2L8 7h8l2.5 4.3 2.5 1.2V16zM6 11.3h12.5M7 18.5a1.7 1.7 0 1 0 0-.1M17 18.5a1.7 1.7 0 1 0 0-.1",
}

export const travelNames: Record<TravelMode, string> = {
  bike: "By bike",
  bus: "By bus",
  car: "By car",
}
