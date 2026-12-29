import trailsJson from "@/data/rideMap/trails.json"
import placesJson from "@/data/rideMap/places.json"
import { byDifficulty } from "./difficulty"
import type { Place, Trail } from "./types"

export const trails = trailsJson as Trail[]
export const places = placesJson as Place[]

export const findTrail = (id: string | null) =>
  trails.find((trail) => trail.id === id) ?? null

export const findPlace = (id: string | null) =>
  places.find((place) => place.id === id) ?? null

export const trailsIn = (areaId: string) =>
  trails
    .filter((trail) => trail.area === areaId)
    .sort((a, b) => byDifficulty(a.difficulty, b.difficulty))
