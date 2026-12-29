import type { LngLat, RideLine } from "./types"

const METRES_PER_DEGREE = 111_320
const LONGITUDE_SQUASH = Math.cos((48.5 * Math.PI) / 180)

const TREES_PER_POINT = 3
const MOST_TREES = 1200
const CLEAR_OF_TRAIL_METRES = 8
const FOREST_DEPTH_METRES = 55
const TREE_SIDES = 6

// Each tier of branches: how wide, and where it starts and ends up the tree
const TIERS = [
  { radius: 0.035, base: 0, top: 0.2, part: "trunk" },
  { radius: 0.15, base: 0.15, top: 0.45, part: "low" },
  { radius: 0.11, base: 0.45, top: 0.72, part: "middle" },
  { radius: 0.06, base: 0.72, top: 1, part: "high" },
]

/** The same trail always grows the same forest */
function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const offset = ([lng, lat]: LngLat, east: number, north: number): LngLat => [
  lng + east / METRES_PER_DEGREE / LONGITUDE_SQUASH,
  lat + north / METRES_PER_DEGREE,
]

function metresApart(a: LngLat, b: LngLat) {
  return Math.hypot(
    (a[0] - b[0]) * METRES_PER_DEGREE * LONGITUDE_SQUASH,
    (a[1] - b[1]) * METRES_PER_DEGREE
  )
}

function ring(center: LngLat, radius: number, turn: number): LngLat[] {
  return Array.from({ length: TREE_SIDES + 1 }, (_, i) => {
    const angle = turn + ((i % TREE_SIDES) / TREE_SIDES) * 2 * Math.PI
    return offset(center, Math.cos(angle) * radius, Math.sin(angle) * radius)
  })
}

function tree(center: LngLat, height: number, turn: number) {
  return TIERS.map(({ radius, base, top, part }): GeoJSON.Feature => ({
    type: "Feature",
    properties: { base: base * height, top: top * height, part },
    geometry: {
      type: "Polygon",
      coordinates: [ring(center, radius * height, turn)],
    },
  }))
}

/** Low-poly firs on both sides of a trail, never on it */
export function forestAlong(line: RideLine): GeoJSON.FeatureCollection {
  const random = seededRandom(line.length * 7919 + 1)
  const trail = line.map(([lng, lat]): LngLat => [lng, lat])
  const perPoint = Math.min(TREES_PER_POINT, MOST_TREES / line.length)
  const features: GeoJSON.Feature[] = []

  for (let i = 0; i < trail.length * perPoint; i++) {
    const near = trail[Math.floor(random() * trail.length)]
    const angle = random() * 2 * Math.PI
    const distance =
      CLEAR_OF_TRAIL_METRES + Math.sqrt(random()) * FOREST_DEPTH_METRES
    const spot = offset(
      near,
      Math.cos(angle) * distance,
      Math.sin(angle) * distance
    )
    const height = 7 + random() * 9
    const turn = random() * Math.PI
    const onTrail = trail.some(
      (point) => metresApart(point, spot) < CLEAR_OF_TRAIL_METRES
    )
    if (!onTrail) features.push(...tree(spot, height, turn))
  }
  return { type: "FeatureCollection", features }
}
