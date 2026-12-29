import type { LngLat, TravelMode } from "./types"

const GOOGLE_TRAVEL_MODES: Record<TravelMode, string> = {
  bike: "bicycling",
  bus: "transit",
  car: "driving",
}

const latLng = ([lng, lat]: LngLat) => `${lat},${lng}`

export function directionsUrl(from: LngLat, to: LngLat, by: TravelMode) {
  const params = new URLSearchParams({
    api: "1",
    origin: latLng(from),
    destination: latLng(to),
    travelmode: GOOGLE_TRAVEL_MODES[by],
  })
  return `https://www.google.com/maps/dir/?${params}`
}

/** Strava's own map, which shows where people ride most */
export const stravaMapUrl = ([lng, lat]: LngLat) =>
  `https://www.strava.com/maps/global-heatmap?sport=MountainBikeRide#14/${lat}/${lng}`

export const trailforksRouteWidgetUrl = (id: number) =>
  `https://www.trailforks.com/widgets/route/?${new URLSearchParams({
    id: String(id),
    w: "100%",
    h: "420px",
    activitytype: "1",
    map: "1",
    elevation: "1",
    trails: "1",
    details: "1",
    s: "0",
    units: "metric",
    basicmap: "1",
  })}`
