"use client"

import { useCallback, useMemo } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { arrivals } from "@/lib/rideMap/arrivals"
import { riderLevels } from "@/lib/rideMap/difficulty"
import { placeCategories } from "@/lib/rideMap/icons"
import type { Trip } from "@/lib/rideMap/planner"
import type { PlaceCategory, TravelMode } from "@/lib/rideMap/types"

export const travelModes: TravelMode[] = ["bike", "bus", "car"]
export const tripLengths = [2, 4, 8]

export type RideMapState = Trip & {
  area: string | null
  trail: string | null
  place: string | null
  night: boolean
  show: PlaceCategory[]
}

const defaults = {
  from: "harbour",
  by: "car",
  level: "blue",
  hours: 4,
} as const

function oneOf<Value>(
  allowed: readonly Value[],
  value: unknown,
  fallback: Value
) {
  return allowed.includes(value as Value) ? (value as Value) : fallback
}

function readState(params: URLSearchParams): RideMapState {
  const shown = params.get("show")?.split(",") ?? []
  return {
    from: oneOf(
      arrivals.map((arrival) => arrival.id),
      params.get("from"),
      defaults.from
    ),
    by: oneOf(travelModes, params.get("by"), defaults.by),
    level: oneOf(riderLevels, params.get("level"), defaults.level),
    hours: oneOf(tripLengths, Number(params.get("hours")), defaults.hours),
    area: params.get("area"),
    trail: params.get("trail"),
    place: params.get("place"),
    night: params.get("night") === "1",
    show: placeCategories.filter((category) => shown.includes(category)),
  }
}

function writeState(state: RideMapState) {
  const params = new URLSearchParams()
  for (const key of ["from", "by", "level", "hours"] as const)
    if (state[key] !== defaults[key]) params.set(key, String(state[key]))
  for (const key of ["area", "trail", "place"] as const)
    if (state[key]) params.set(key, state[key])
  if (state.night) params.set("night", "1")
  if (state.show.length) params.set("show", state.show.join(","))
  return params.toString()
}

/** The URL holds the state, so every view of the map can be shared */
export function useRideMapState() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const state = useMemo(
    () => readState(new URLSearchParams(searchParams)),
    [searchParams]
  )

  const update = useCallback(
    (changes: Partial<RideMapState>) => {
      const current = readState(new URLSearchParams(window.location.search))
      const query = writeState({ ...current, ...changes })
      const url = query ? `${pathname}?${query}` : pathname
      const opensSomething =
        "area" in changes || "trail" in changes || "place" in changes
      if (opensSomething) window.history.pushState(null, "", url)
      else window.history.replaceState(null, "", url)
    },
    [pathname]
  )

  return [state, update] as const
}
