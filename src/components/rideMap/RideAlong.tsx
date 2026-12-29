import { useEffect, useMemo, useState } from "react"
import { Marker, type Map as MapLibreMap } from "maplibre-gl"
import { travelIcons } from "@/lib/rideMap/icons"
import { forestAlong } from "@/lib/rideMap/forest"
import { TERRAIN } from "@/lib/rideMap/terrain"
import { frameAt, rideFrames, rideSeconds } from "@/lib/rideMap/rideAlong"
import type { LngLat, RideLine, Trail } from "@/lib/rideMap/types"
import ElevationProfile from "./ElevationProfile"

const FOREST = "forest"
const SADDLE_ZOOM = 19.5

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function useRideLine(trailId: string, onMissing: () => void) {
  const [line, setLine] = useState<RideLine | null>(null)
  useEffect(() => {
    let current = true
    fetch("/ride-map/rides.json")
      .then((response) => response.json())
      .then((rides: Record<string, RideLine>) => {
        if (current) setLine(rides[trailId])
      })
      .catch(onMissing)
    return () => {
      current = false
    }
  }, [trailId, onMissing])
  return line
}

function useRiderMarker(map: MapLibreMap, start: LngLat) {
  const [marker] = useState(() => {
    const element = document.createElement("div")
    element.className = "rider-marker"
    element.innerHTML = `<svg class="ride-map-icon" viewBox="0 0 24 24"><path d="${travelIcons.bike}"/></svg>`
    return new Marker({ element, anchor: "bottom" }).setLngLat(start)
  })
  useEffect(() => {
    marker.addTo(map)
    map.setCenterClampedToGround(false)
    return () => {
      marker.remove()
      map.setCenterClampedToGround(true)
    }
  }, [map, marker])
  return marker
}

function useForest(map: MapLibreMap, line: RideLine) {
  useEffect(() => {
    map.addSource(FOREST, { type: "geojson", data: forestAlong(line) })
    map.addLayer({
      id: FOREST,
      type: "fill-extrusion",
      source: FOREST,
      paint: {
        "fill-extrusion-color": [
          "match",
          ["get", "part"],
          "trunk",
          "#5b3b26",
          "low",
          "#1f4d33",
          "middle",
          "#2a6340",
          "#3a7a4d",
        ],
        "fill-extrusion-base": ["get", "base"],
        "fill-extrusion-height": ["get", "top"],
      },
    })
    return () => {
      if (map.getLayer(FOREST)) map.removeLayer(FOREST)
      if (map.getSource(FOREST)) map.removeSource(FOREST)
    }
  }, [map, line])
}

function Ride({
  map,
  trail,
  line,
  onExit,
}: {
  map: MapLibreMap
  trail: Trail
  line: RideLine
  onExit: () => void
}) {
  const frames = useMemo(() => rideFrames(line), [line])
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const marker = useRiderMarker(map, frames[0].rider)
  useForest(map, line)

  useEffect(() => {
    if (!playing) return
    let request: number
    let previous: number | null = null
    const seconds = rideSeconds(trail.km)
    const advance = (now: number) => {
      const elapsed = previous == null ? 0 : (now - previous) / 1000
      previous = now
      setProgress((current) => Math.min(1, current + elapsed / seconds))
      request = requestAnimationFrame(advance)
    }
    request = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(request)
  }, [playing, trail.km])

  const frame = frameAt(frames, progress)
  const finished = progress >= 1

  useEffect(() => {
    const { rider, center, bearing, elevation, pitch } = frameAt(
      frames,
      progress
    )
    map.jumpTo({
      center,
      bearing,
      elevation: elevation * TERRAIN.exaggeration,
      pitch,
      zoom: SADDLE_ZOOM,
    })
    marker.setLngLat(rider)
  }, [map, marker, frames, progress])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onExit()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onExit])

  const playOrPause = () => {
    if (finished) setProgress(0)
    setPlaying(finished || !playing)
  }

  return (
    <div className="ride-along">
      <div className="ride-along__head">
        <strong>{trail.name}</strong>
        <span>{Math.round(frame.elevation)} m</span>
        <button type="button" className="ride-button" onClick={playOrPause}>
          {finished ? "Ride again" : playing ? "Pause" : "Ride"}
        </button>
        <button type="button" className="ride-button" onClick={onExit}>
          Get off
        </button>
      </div>
      <div className="ride-along__track">
        <ElevationProfile trail={trail} progress={progress} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.001"
          value={progress}
          aria-label="Position along the trail"
          onChange={(event) => {
            setPlaying(false)
            setProgress(Number(event.target.value))
          }}
        />
      </div>
    </div>
  )
}

export default function RideAlong({
  map,
  trail,
  onExit,
}: {
  map: MapLibreMap
  trail: Trail
  onExit: () => void
}) {
  const line = useRideLine(trail.id, onExit)
  if (!line) return null
  return <Ride map={map} trail={trail} line={line} onExit={onExit} />
}
