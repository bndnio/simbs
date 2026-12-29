import { areas } from "../../src/lib/rideMap/areas.ts"
import type {
  Area,
  Difficulty,
  LngLat,
  RideLine,
  Trail,
} from "../../src/lib/rideMap/types.ts"
import { rideBearings } from "../../src/lib/rideMap/rideAlong.ts"
import { TERRAIN } from "../../src/lib/rideMap/terrain.ts"
import {
  evenlySpaced,
  lineMetres,
  longestChain,
  metresBetween,
  pointAt,
  pointsEvery,
  roundPoint,
  simplify,
} from "./geo.ts"
import { elevationAt, overpass, type OsmElement } from "./sources.ts"

const PROFILE_POINTS = 48
const RIDE_STEP_METRES = 12
const JUNCTION_METRES = 40

const CAMERA_REACH_METRES = [50, 70, 90]
const CAMERA_CLEARANCE_METRES = 7
const LOWEST_CAMERA_PITCH = 72
const HIGHEST_CAMERA_PITCH = 35

const IMBA_DIFFICULTY: Record<string, Difficulty> = {
  "0": "green",
  "1": "green",
  "2": "blue",
  "3": "black",
  "4": "double",
}

// SIMBS's own list of Partridge blues, from the October 2025 challenge
const SIMBS_RATINGS: Record<string, Difficulty> = {
  Hawk: "blue",
  "Danger Trail": "blue",
  "Will the Thrill": "blue",
}

// Where OpenStreetMap also maps trails that aren't sanctioned, only trails
// that SIMBS has named as open, or that are rated and signed, are included
const NAMED_AS_OPEN: Record<string, RegExp> = {
  partridge:
    /^(Hawk|Danger Trail|Will the Thrill|Gnartridge|Joe's Berms|Swipe Right|West Access|Satellite Double Track|Regional Trail)$/,
  thetis: /^(Tom'?s|Lighthouse|Mostly Open|Steep And Deep|Stewart)/i,
}

const CASUAL_PATHS =
  /Ed Nixon|Glen Lake Trail|Walk Up|Loop Trail|Galloping Goose|Water Access|Estuary|Wilderness Trail/

// Networks where OpenStreetMap rarely records bike access on real bike trails
const UNTAGGED_NETWORKS = ["tzouhalem", "maple", "burnt-bridge", "cobble-hill"]
const ROAD_NAMES =
  /road|roadie|mainline|^M-?\d|^[A-Z]{1,2}\d|^(df|pl|rt)\d*|branch|haul|^Eagle-|^EHF|^#/i

type Tags = Record<string, string>

function isOpenToBikes(area: Area, tags: Tags) {
  const { name = "", bicycle = "", access = "" } = tags
  const rated = "mtb:scale:imba" in tags
  if (bicycle === "no" || /private|no/.test(access)) return false
  if (CASUAL_PATHS.test(name)) return false
  if (NAMED_AS_OPEN[area.id]?.test(name)) return true
  if (area.id === "partridge") return false
  if (area.id === "thetis")
    return rated && bicycle === "designated" && !/scafe/i.test(name)
  if (tags.informal === "yes") return rated && bicycle === "yes" && name !== ""
  if (rated || "mtb:scale" in tags) return true
  if (!name || ROAD_NAMES.test(name)) return false
  return (
    /yes|designated|permissive/.test(bicycle) ||
    UNTAGGED_NETWORKS.includes(area.id)
  )
}

function difficultyOf(tags: Tags): Difficulty {
  return (
    IMBA_DIFFICULTY[tags["mtb:scale:imba"]] ??
    SIMBS_RATINGS[tags.name] ??
    "unrated"
  )
}

function areaAt([lng, lat]: LngLat) {
  return areas.find(
    ({ bounds: [west, south, east, north] }) =>
      lng > west && lng < east && lat > south && lat < north
  )
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

type Segment = { line: LngLat[]; tags: Tags; difficulty: Difficulty }

function mainDifficulty(segments: Segment[]) {
  const metres = new Map<Difficulty, number>()
  for (const { difficulty, line } of segments)
    metres.set(difficulty, (metres.get(difficulty) ?? 0) + lineMetres(line))
  return [...metres].sort((a, b) => b[1] - a[1])[0][0]
}

/** Raises the camera where the hill behind the rider would swallow it */
async function pitchClearOf(point: LngLat, bearing: number, ground: number) {
  const behind = await Promise.all(
    CAMERA_REACH_METRES.map(async (metres) => {
      const spot = pointAt(point, bearing + 180, metres)
      const rise = (await elevationAt(spot)) + CAMERA_CLEARANCE_METRES - ground
      return Math.atan2(rise * TERRAIN.exaggeration, metres)
    })
  )
  const steepest = (Math.max(...behind) * 180) / Math.PI
  const pitch = Math.min(LOWEST_CAMERA_PITCH, 90 - steepest)
  return Math.round(Math.max(HIGHEST_CAMERA_PITCH, pitch))
}

type NamedTrails = Map<string, { area: Area; segments: Segment[] }>

function trailsNear(end: LngLat, ownId: string, named: NamedTrails) {
  return [...named]
    .filter(
      ([id, { segments }]) =>
        id !== ownId &&
        segments.some(({ line }) =>
          pointsEvery(line, JUNCTION_METRES / 2).some(
            (point) => metresBetween(point, end) < JUNCTION_METRES
          )
        )
    )
    .map(([id]) => id)
}

async function rideDownhill(line: LngLat[]): Promise<LngLat[]> {
  const [start, end] = await Promise.all([
    elevationAt(line[0]),
    elevationAt(line.at(-1)!),
  ])
  return start >= end ? line : line.toReversed()
}

export async function buildTrails() {
  const queries = areas
    .filter((area) => area.kind !== "future")
    .map(({ bounds: [west, south, east, north] }) => {
      const box = `(${south},${west},${north},${east})`
      return `way["highway"~"path|track|footway|cycleway|bridleway"]${box};`
    })
  const ways = await overpass(`(${queries.join("")});out tags geom;`)

  const features: GeoJSON.Feature[] = []
  const named: NamedTrails = new Map()

  for (const way of ways as Required<OsmElement>[]) {
    const line = way.geometry.map(({ lon, lat }): LngLat => [lon, lat])
    const area = areaAt(line[0])
    if (!area || !isOpenToBikes(area, way.tags)) continue

    const { name } = way.tags
    const difficulty = difficultyOf(way.tags)
    const id = name ? `${area.id}/${slug(name)}` : null
    if (id) {
      const trail = named.get(id) ?? { area, segments: [] }
      trail.segments.push({ line, tags: way.tags, difficulty })
      named.set(id, trail)
    }
    features.push({
      type: "Feature",
      properties: { id, name: name ?? null, area: area.id, difficulty },
      geometry: {
        type: "LineString",
        coordinates: simplify(line, 0.00001).map(roundPoint),
      },
    })
  }

  const trails: Trail[] = []
  const rides: Record<string, RideLine> = {}
  for (const [id, { area, segments }] of named) {
    const metres = segments.reduce((sum, { line }) => sum + lineMetres(line), 0)
    if (metres < 80) continue
    const line = await rideDownhill(longestChain(segments.map((s) => s.line)))
    const profile = await Promise.all(
      evenlySpaced(line, PROFILE_POINTS).map(elevationAt)
    )
    const ride = pointsEvery(line, RIDE_STEP_METRES)
    const elevations = await Promise.all(ride.map(elevationAt))
    const bearings = rideBearings(ride)
    const pitches = await Promise.all(
      ride.map((point, i) => pitchClearOf(point, bearings[i], elevations[i]))
    )
    rides[id] = ride.map((point, i) => [
      ...roundPoint(point),
      Number(elevations[i].toFixed(1)),
      pitches[i],
    ])
    trails.push({
      id,
      name: segments[0].tags.name,
      area: area.id,
      difficulty: mainDifficulty(segments),
      km: Number((metres / 1000).toFixed(2)),
      high: Math.round(Math.max(...profile)),
      low: Math.round(Math.min(...profile)),
      profile: profile.map(Math.round),
      center: roundPoint(ride[Math.floor(ride.length / 2)]),
      leadsTo: trailsNear(line.at(-1)!, id, named),
    })
  }

  trails.sort((a, b) => a.name.localeCompare(b.name))
  return { features, trails, rides }
}
