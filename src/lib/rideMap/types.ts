export type LngLat = [number, number]

export type Difficulty = "green" | "blue" | "black" | "double" | "unrated"
export type RiderLevel = Exclude<Difficulty, "unrated">

export type TravelMode = "bike" | "bus" | "car"

export type AreaKind = "network" | "park" | "future"

export type FeaturedRoute = {
  trailforksId: number
  name: string
  level: "Beginner" | "Intermediate" | "Advanced"
}

export type SourceLink = { label: string; href: string }

export type Area = {
  id: string
  name: string
  kind: AreaKind
  steward: string
  tagline: string
  description: string
  goodToKnow: string[]
  levels: RiderLevel[]
  trailhead: LngLat
  trailheadName: string
  /** Where the sign stands, when that isn't the trailhead */
  pin?: LngLat
  /** Trails starting inside this box belong to the area: west, south, east, north */
  bounds: [number, number, number, number]
  camera: { center: LngLat; zoom: number; bearing: number }
  routes: FeaturedRoute[]
  trailforksUrl?: string
  links: SourceLink[]
  newsKeywords: string[]
}

export type Arrival = {
  id: string
  name: string
  detail: string
  point: LngLat
  tip: string
}

export type AccessLeg = {
  km: number
  climb: number | null
  minutes: number
  /** Crosses Saanich Inlet on the Brentwood Bay to Mill Bay ferry */
  millBayFerry?: boolean
}

export type BusAccess = {
  stop: string
  point: LngLat
  routes: { number: string; name: string }[]
  lastLeg: AccessLeg
}

export type AreaAccess = {
  bus: BusAccess | null
  from: Record<string, { bike: AccessLeg | null; car: AccessLeg }>
}

export type Trail = {
  id: string
  name: string
  area: string
  difficulty: Difficulty
  km: number
  high: number
  low: number
  /** Evenly spaced elevations in metres, from the start of the ride line */
  profile: number[]
  center: LngLat
  /** Trails you can turn onto at the bottom */
  leadsTo: string[]
}

/** The pitch keeps the chasing camera above the slope behind the rider */
export type RideLine = [
  lng: number,
  lat: number,
  elevation: number,
  pitch: number,
][]

export type PlaceCategory =
  "shop" | "food" | "swim" | "lookout" | "camp" | "skills"

export type Place = {
  id: string
  name: string
  category: PlaceCategory
  point: LngLat
  website?: string
  rentals?: boolean
  note?: string
}

export type AreaNews = { uid: string; title: string }
