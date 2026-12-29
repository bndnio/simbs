import type {
  LngLat,
  Place,
  PlaceCategory,
} from "../../src/lib/rideMap/types.ts"
import { roundPoint } from "./geo.ts"
import { overpass, type OsmElement } from "./sources.ts"

const REGION = "(48.33,-123.98,48.95,-123.30)"

const SWIM_SPOTS =
  /^(Durrance Lake|Hamsterly Beach|Eagle Beach|Glen Lake South Beach|Willows Beach|Sand Pebble Beach|Gonzales Beach)$/
const RIDER_LOOKOUTS =
  /^(Jocelyn Hill Viewpoint|Squally Reach Viewpoint|Tzouhalem Cross|Jitka's Bench|Mary's View|Naughty Hill|Viewtop Summit|Prospector Trail Viewpoint)$/
const CAMPGROUNDS =
  /^(Goldstream Campground|Bamberton Provincial Park Campground|Smonećten \(McDonald\) Campground|Island View Beach Regional Park Campground|Spring Salmon Place Campground|Sooke River Campground|Stoltz Pool Campground)$/
const SKILLS_PARKS =
  /^(Topaz Bike Park|Tripp Station Bike Park|Cecelia Ravine Bike Park|Greater Victoria BMX)$/
const CLOSED_TO_WALK_INS = /MEC|Pedego|E-Bike|Electric/

// Places SIMBS has pointed riders to that OpenStreetMap doesn't have
const FROM_SIMBS: Place[] = [
  {
    id: "junction-cidery",
    name: "Junction Orchard & Cidery",
    category: "food",
    point: [-123.43708, 48.52344],
    note: "The Tenner Two après. You can roll down to it from Hartland on Executive West.",
  },
]

const NOTES: Record<string, string> = {
  "Durrance Lake":
    "Between Hartland and Partridge Hills. Best post-ride swim there is.",
  "Oak Bay Bicycles": "Rents mountain bikes and e-MTBs.",
}
const RENTS_BIKES = /Oak Bay Bicycles|The Pedaler|Victoria Bike Rentals/

function onVancouverIsland([lng, lat]: LngLat) {
  const saltSpring = lat > 48.7 && lng > -123.568
  return !saltSpring
}

function categoryOf(tags: Record<string, string>): PlaceCategory | null {
  const { name } = tags
  if (/bicycle|rental/.test(`${tags.shop} ${tags.amenity}`))
    return CLOSED_TO_WALK_INS.test(name) && !RENTS_BIKES.test(name)
      ? null
      : "shop"
  if (tags.craft || tags.microbrewery || /^Hot House Pizza/.test(name))
    return /Byou/.test(name) ? null : "food"
  if (SWIM_SPOTS.test(name)) return "swim"
  if (RIDER_LOOKOUTS.test(name)) return "lookout"
  if (CAMPGROUNDS.test(name)) return "camp"
  if (SKILLS_PARKS.test(name)) return "skills"
  return null
}

const secureUrl = (url?: string) =>
  url && /^https?:\/\//.test(url) ? url.replace(/^http:/, "https:") : undefined

function toPlace(element: OsmElement): Place | null {
  const tags = element.tags ?? {}
  const { lat, lon } = element.center ?? element
  const category = tags.name ? categoryOf(tags) : null
  if (!category || lat == null || lon == null) return null
  const point = roundPoint([lon, lat])
  if (!onVancouverIsland(point)) return null
  return {
    id: `${element.type}-${element.id}`,
    name: tags.name,
    category,
    point,
    website: secureUrl(tags.website),
    rentals:
      tags["service:bicycle:rental"] === "yes" ||
      tags.amenity === "bicycle_rental" ||
      RENTS_BIKES.test(tags.name) ||
      undefined,
    note: NOTES[tags.name],
  }
}

export async function buildPlaces(): Promise<Place[]> {
  const selectors = [
    '["shop"="bicycle"]["name"]',
    '["amenity"="bicycle_rental"]["name"]',
    '["craft"~"brewery|cider|distillery"]["name"]',
    '["microbrewery"="yes"]["name"]',
    '["name"="Hot House Pizza"]',
    '["tourism"~"camp_site|viewpoint"]["name"]',
    '["natural"~"beach|water"]["name"]',
    '["leisure"~"pitch|track"]["sport"~"bmx"]["name"]',
  ]
  const elements = await overpass(
    `(${selectors.map((selector) => `nwr${selector}${REGION};`).join("")});out tags center;`
  )
  const seen = new Set<string>()
  const places = elements.flatMap((element) => {
    const place = toPlace(element)
    if (!place) return []
    const key = `${place.name}@${place.point.map((n) => n.toFixed(3))}`
    if (seen.has(key)) return []
    seen.add(key)
    return [place]
  })
  return [...FROM_SIMBS, ...places].sort((a, b) => a.name.localeCompare(b.name))
}
