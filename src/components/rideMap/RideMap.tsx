"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic"
import type { Map as MapLibreMap } from "maplibre-gl"
import { useRideMapState } from "@/hooks/useRideMapState"
import { findArea } from "@/lib/rideMap/areas"
import type { MapView } from "@/lib/rideMap/mapStyle"
import { findPlace, findTrail } from "@/lib/rideMap/trails"
import type { RideNews } from "@/lib/rideMap/siteContent"
import AreaPanel from "./AreaPanel"
import PlacePanel from "./PlacePanel"
import PlaceToggles from "./PlaceToggles"
import TrailPanel from "./TrailPanel"
import TripPlanner from "./TripPlanner"

const MapCanvas = dynamic(() => import("./MapCanvas"), { ssr: false })
const RideAlong = dynamic(() => import("./RideAlong"), { ssr: false })

export default function RideMap({
  news,
  sponsorPlaceIds,
}: {
  news: RideNews
  sponsorPlaceIds: string[]
}) {
  const [state, update] = useRideMapState()
  const [map, setMap] = useState<MapLibreMap | null>(null)
  const [mapFailed, setMapFailed] = useState(false)
  const [ridingTrail, setRidingTrail] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const shownSelection = useRef([state.area, state.trail, state.place].join())

  const area = findArea(state.area)
  const trail = findTrail(state.trail)
  const place = findPlace(state.place)
  const riding = trail != null && ridingTrail === trail.id
  const { night, show, from, by } = state

  const view = useMemo<MapView>(
    () => ({
      night,
      areaId: area?.id ?? null,
      trailId: trail?.id ?? null,
      placeId: place?.id ?? null,
      categories: show,
      access: { from, by },
    }),
    [night, area, trail, place, show, from, by]
  )

  const failMap = useCallback(() => setMapFailed(true), [])
  const stopRiding = useCallback(() => setRidingTrail(null), [])

  const selection = [state.area, state.trail, state.place].join()
  useEffect(() => {
    if (shownSelection.current === selection) return
    shownSelection.current = selection
    panel.current?.scrollTo({ top: 0 })
    panel.current?.focus({ preventScroll: true })
    root.current?.scrollIntoView({ block: "start" })
  }, [selection])

  return (
    <div ref={root} className={`ride-map ${riding ? "ride-map--riding" : ""}`}>
      <div className="ride-map__stage">
        {mapFailed ? (
          <p className="ride-map__failed">
            This browser can’t draw the 3D map. The guide still works.
          </p>
        ) : (
          <MapCanvas
            view={view}
            riding={riding}
            update={update}
            onReady={setMap}
            onFail={failMap}
          />
        )}
        {!riding && (
          <>
            <button
              type="button"
              className="night-switch"
              aria-pressed={night}
              onClick={() => update({ night: !night })}
            >
              Night ride
            </button>
            <PlaceToggles
              shown={show}
              onChange={(categories) => update({ show: categories })}
            />
          </>
        )}
        {riding && map && (
          <RideAlong map={map} trail={trail} onExit={stopRiding} />
        )}
      </div>

      <div className="ride-panel" ref={panel} tabIndex={-1}>
        {place ? (
          <PlacePanel
            place={place}
            trip={state}
            sponsor={sponsorPlaceIds.includes(place.id)}
            backTo={trail?.name ?? area?.name ?? "All riding areas"}
            update={update}
          />
        ) : trail && area ? (
          <TrailPanel
            trail={trail}
            area={area}
            news={news.trails[trail.id] ?? []}
            canRide={map != null}
            onRide={() => setRidingTrail(trail.id)}
            update={update}
          />
        ) : area ? (
          <AreaPanel
            area={area}
            trip={state}
            news={news.areas[area.id] ?? []}
            update={update}
          />
        ) : (
          <TripPlanner trip={state} update={update} />
        )}
      </div>
    </div>
  )
}
