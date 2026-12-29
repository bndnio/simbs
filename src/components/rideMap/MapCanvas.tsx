import { useEffect, useRef, useState } from "react"
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
  type MapMouseEvent,
} from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { areas, findArea } from "@/lib/rideMap/areas"
import { arrivals } from "@/lib/rideMap/arrivals"
import { placeCategories, placeIcons } from "@/lib/rideMap/icons"
import { rideMapStyle, type MapView } from "@/lib/rideMap/mapStyle"
import { findPlace, findTrail } from "@/lib/rideMap/trails"
import type { Area, LngLat } from "@/lib/rideMap/types"
import type { RideMapState } from "@/hooks/useRideMapState"

setWorkerUrl(
  new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href
)

const OVERVIEW = { pitch: 48, bearing: -14 }
const ALL_AREAS: [LngLat, LngLat] = [
  [-123.76, 48.4],
  [-123.34, 48.8],
]
const ROOM_FOR_SIGNS = { top: 50, right: 45, bottom: 60, left: 60 }
const PHONE_WIDTH = 600
const OFFSHORE = {
  center: [-123.32, 48.36] as LngLat,
  zoom: 9.2,
  pitch: 68,
  bearing: -40,
}
const REGION: [LngLat, LngLat] = [
  [-125.2, 47.7],
  [-122.2, 49.7],
]
const CLICKABLE_LAYERS = ["places", "trails-touch"]
const SIGNS_POINTING_WEST = [
  "partridge",
  "jordie-lunn",
  "bear-mountain",
  "harbourview",
  "burnt-bridge",
  "tzouhalem",
]

type Update = (changes: Partial<RideMapState>) => void

function placePin(iconPath: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="96" viewBox="0 0 40 48"><path d="M9 1h22l8 8v22l-8 8h-6l-5 8-5-8H9l-8-8V9z" fill="#4a2e1d" stroke="#fffdf4" stroke-width="2"/><g transform="translate(8 8)" fill="none" stroke="#ffd23f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPath}"/></g></svg>`
}

async function addPlacePins(map: MapLibreMap) {
  await Promise.all(
    placeCategories.map(async (category) => {
      const image = new Image(80, 96)
      const svg = placePin(placeIcons[category])
      image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
      await image.decode()
      map.addImage(`place-${category}`, image)
    })
  )
}

// The pins for places are added once the map has loaded
const withoutPlaces = (view: MapView): MapView => ({
  ...view,
  categories: [],
  placeId: null,
})

function foldAwayCredits(map: MapLibreMap) {
  map
    .getContainer()
    .querySelector(".maplibregl-ctrl-attrib")
    ?.classList.remove("maplibregl-compact-show")
}

function areaSign(area: Area, onClick: () => void) {
  const post = document.createElement("div")
  const side = SIGNS_POINTING_WEST.includes(area.id) ? "west" : "east"
  post.className = `map-sign map-sign--${side} map-sign--${area.kind}`
  const board = document.createElement("button")
  board.type = "button"
  board.textContent = area.name
  board.addEventListener("click", (event) => {
    event.stopPropagation()
    onClick()
  })
  post.append(board)
  return post
}

function arrivalSign(name: string) {
  const sign = document.createElement("div")
  sign.className = "arrival-sign"
  sign.textContent = name
  return sign
}

function useMap(
  container: React.RefObject<HTMLDivElement | null>,
  view: MapView,
  onReady: (map: MapLibreMap | null) => void,
  onFail: () => void
) {
  const [map, setMap] = useState<MapLibreMap | null>(null)
  const firstView = useRef(view)

  useEffect(() => {
    let instance: MapLibreMap
    try {
      instance = new MapLibreMap({
        container: container.current!,
        style: rideMapStyle(withoutPlaces(firstView.current)),
        ...OFFSHORE,
        maxBounds: REGION,
        minZoom: 7.5,
        maxZoom: 20,
        maxPitch: 78,
        attributionControl: { compact: true },
      })
    } catch {
      onFail()
      return
    }
    instance.addControl(
      new NavigationControl({ visualizePitch: true }),
      "top-right"
    )
    instance.once("load", async () => {
      await addPlacePins(instance)
      if (window.innerWidth < PHONE_WIDTH) foldAwayCredits(instance)
      setMap(instance)
      onReady(instance)
    })
    return () => {
      onReady(null)
      setMap(null)
      instance.remove()
    }
  }, [container, onReady, onFail])

  return map
}

function useMapClicks(map: MapLibreMap | null, update: Update) {
  useEffect(() => {
    if (!map) return
    const featureAt = (event: MapMouseEvent) =>
      map.queryRenderedFeatures(event.point, { layers: CLICKABLE_LAYERS })[0]
    const onClick = (event: MapMouseEvent) => {
      const feature = featureAt(event)
      if (!feature) return
      const { id, area } = feature.properties
      if (feature.layer.id === "places") update({ place: id })
      else update({ area, trail: id, place: null })
    }
    const onMove = (event: MapMouseEvent) => {
      map.getCanvas().style.cursor = featureAt(event) ? "pointer" : ""
    }
    map.on("click", onClick)
    map.on("mousemove", onMove)
    return () => {
      map.off("click", onClick)
      map.off("mousemove", onMove)
    }
  }, [map, update])
}

function useSigns(
  map: MapLibreMap | null,
  { areaId, access }: MapView,
  update: Update
) {
  const from = access?.from
  useEffect(() => {
    if (!map) return
    const markers = areas
      .filter((area) => area.id !== areaId)
      .map((area) =>
        new Marker({
          element: areaSign(area, () =>
            update({ area: area.id, trail: null, place: null })
          ),
          anchor: "bottom",
        })
          .setLngLat(area.pin ?? area.trailhead)
          .addTo(map)
      )
    return () => markers.forEach((marker) => marker.remove())
  }, [map, areaId, update])

  useEffect(() => {
    const arrival = arrivals.find(({ id }) => id === from)
    if (!map || !arrival) return
    const marker = new Marker({
      element: arrivalSign(arrival.name),
      anchor: "bottom",
    })
      .setLngLat(arrival.point)
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, from])
}

function useCamera(
  map: MapLibreMap | null,
  { areaId, trailId, placeId }: MapView,
  riding: boolean
) {
  useEffect(() => {
    if (!map || riding) return
    const trail = findTrail(trailId)
    const place = findPlace(placeId)
    const area = findArea(areaId)
    if (place) map.flyTo({ center: place.point, zoom: 14.2, pitch: 50 })
    else if (trail) map.flyTo({ center: trail.center, zoom: 15.2, pitch: 60 })
    else if (area) map.flyTo({ ...area.camera, pitch: 62 })
    else {
      const overview = map.cameraForBounds(ALL_AREAS, {
        ...OVERVIEW,
        padding: ROOM_FOR_SIGNS,
      })
      map.flyTo({ ...overview, ...OVERVIEW, duration: 3200 })
    }
  }, [map, areaId, trailId, placeId, riding])
}

export default function MapCanvas({
  view,
  riding,
  update,
  onReady,
  onFail,
}: {
  view: MapView
  riding: boolean
  update: Update
  onReady: (map: MapLibreMap | null) => void
  onFail: () => void
}) {
  const container = useRef<HTMLDivElement>(null)
  const map = useMap(container, view, onReady, onFail)

  useEffect(() => {
    if (!riding) map?.setStyle(rideMapStyle(view))
  }, [map, view, riding])

  useMapClicks(map, update)
  useSigns(map, view, update)
  useCamera(map, view, riding)

  return (
    <div
      ref={container}
      className="ride-map__canvas"
      role="region"
      aria-label="Map of riding around Victoria"
    />
  )
}
