import accessJson from "@/data/rideMap/access.json"
import { areas } from "./areas"
import { formatMinutes } from "./format"
import { trails } from "./trails"
import type { Area, AreaAccess, RiderLevel, TravelMode } from "./types"

export const access = accessJson as unknown as Record<string, AreaAccess>

export type Trip = {
  from: string
  by: TravelMode
  level: RiderLevel
  hours: number
}

export type Suggestion = {
  area: Area
  travelMinutes: number | null
  verdict: string
  fits: boolean
}

const MIN_RIDING_MINUTES = 60

// Some networks have no ratings in OpenStreetMap, but still suit the level
const UNRATED_SHARE = 0.25

function kmAtLevel(area: Area, level: RiderLevel) {
  return trails
    .filter((trail) => trail.area === area.id)
    .reduce((km, trail) => {
      if (trail.difficulty === level) return km + trail.km
      if (trail.difficulty === "unrated") return km + trail.km * UNRATED_SHARE
      return km
    }, 0)
}

function suggest(area: Area, trip: Trip): Suggestion {
  const { bus, from } = access[area.id]
  const leg = from[trip.from][trip.by === "car" ? "car" : "bike"]
  const base = { area, travelMinutes: null, fits: false }

  if (area.kind === "future") {
    return { ...base, verdict: "Not open for riding yet. Come and dig." }
  }

  const suitsLevel = area.levels.includes(trip.level)

  if (trip.by === "bus") {
    if (!bus || trip.from === "nanaimo")
      return { ...base, verdict: "No useful bus from here" }
    const numbers = bus.routes.map((route) => route.number).join(", ")
    return {
      ...base,
      fits: suitsLevel,
      verdict: `Bus ${numbers}, then ${formatMinutes(Math.max(1, bus.lastLeg.minutes))} by bike`,
    }
  }

  if (!leg) return { ...base, verdict: "Too far to ride to in a day" }

  const ridingMinutes = trip.hours * 60 - leg.minutes * 2
  const travel = formatMinutes(leg.minutes)
  if (ridingMinutes < MIN_RIDING_MINUTES)
    return {
      ...base,
      travelMinutes: leg.minutes,
      verdict: `${travel} each way: too far for ${trip.hours} hours`,
    }
  return {
    ...base,
    travelMinutes: leg.minutes,
    fits: suitsLevel,
    verdict: suitsLevel
      ? `${travel} each way, ${formatMinutes(ridingMinutes)} left to ride`
      : `${travel} each way, little at your level`,
  }
}

function ranking({ area, travelMinutes, fits }: Suggestion, trip: Trip) {
  const effort = travelMinutes ?? access[area.id].bus?.lastLeg.minutes ?? 120
  const choice = Math.log2(1 + kmAtLevel(area, trip.level))
  const notHere = fits ? 0 : 1000
  const lastPlace = area.kind === "future" ? 1000 : 0
  return effort - choice * 14 + notHere + lastPlace
}

export function suggestAreas(trip: Trip): Suggestion[] {
  return areas
    .map((area) => suggest(area, trip))
    .sort((a, b) => ranking(a, trip) - ranking(b, trip))
}
