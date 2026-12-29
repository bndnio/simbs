import { createHash } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import type { AccessLeg, LngLat } from "../../src/lib/rideMap/types.ts"

const CACHE_DIR = path.resolve(".ride-map-cache")
const USER_AGENT = "ride-map-build/1.0"
const MAX_ATTEMPTS = 6
const TERRAIN_ZOOM = 14
const TERRAIN_TILE_SIZE = 512

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function fetchOnce(url: string, body?: string) {
  const response = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: { "User-Agent": USER_AGENT },
    body: body && new URLSearchParams({ data: body }),
    signal: AbortSignal.timeout(60_000),
  })
  if (!response.ok) throw new Error(`${response.status} from ${url}`)
  return Buffer.from(await response.arrayBuffer())
}

/** The free services drop requests when they're busy */
async function fetchPatiently(url: string, body?: string) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetchOnce(url, body)
    } catch (error) {
      if (attempt === MAX_ATTEMPTS) throw error
      await pause(attempt * 2000)
    }
  }
}

/** Downloads once, so rebuilding doesn't hit these services again */
export async function download(url: string, body?: string): Promise<Buffer> {
  const key = createHash("sha1")
    .update(url + (body ?? ""))
    .digest("hex")
  const file = path.join(CACHE_DIR, key)
  try {
    return await readFile(file)
  } catch {
    const data = await fetchPatiently(url, body)
    await mkdir(CACHE_DIR, { recursive: true })
    await writeFile(file, data)
    return data
  }
}

const downloadJson = async (url: string, body?: string) =>
  JSON.parse((await download(url, body)).toString())

export type OsmElement = {
  type: "node" | "way" | "relation"
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
  geometry?: { lat: number; lon: number }[]
  members?: { type: string; geometry?: { lat: number; lon: number }[] }[]
}

export async function overpass(query: string): Promise<OsmElement[]> {
  const url = "https://overpass-api.de/api/interpreter"
  return (await downloadJson(url, `[out:json][timeout:60];${query}`)).elements
}

export async function bikeRoute(from: LngLat, to: LngLat) {
  const lonlats = [from, to].map((point) => point.join(",")).join("|")
  const { features } = await downloadJson(
    `https://brouter.de/brouter?lonlats=${lonlats}&profile=trekking&alternativeidx=0&format=geojson`
  )
  const { properties, geometry } = features[0]
  const leg: AccessLeg = {
    km: Number((properties["track-length"] / 1000).toFixed(1)),
    climb: Number(properties["filtered ascend"]),
    minutes: Math.round(properties["total-time"] / 60),
  }
  const line = geometry.coordinates.map(([lng, lat]: number[]): LngLat => [
    lng,
    lat,
  ])
  return { leg, line: line as LngLat[] }
}

export async function carRoute(from: LngLat, to: LngLat) {
  const { routes } = await downloadJson(
    `https://router.project-osrm.org/route/v1/driving/${from.join(",")};${to.join(",")}?overview=full&geometries=geojson`
  )
  const leg: AccessLeg = {
    km: Number((routes[0].distance / 1000).toFixed(1)),
    climb: null,
    minutes: Math.round(routes[0].duration / 60),
  }
  return { leg, line: routes[0].geometry.coordinates as LngLat[] }
}

type TerrainTile = { pixels: Buffer; channels: number }
const terrainTiles = new Map<string, Promise<TerrainTile>>()

function terrainTile(x: number, y: number) {
  const key = `${x}/${y}`
  let tile = terrainTiles.get(key)
  if (!tile) {
    tile = download(
      `https://tiles.mapterhorn.com/${TERRAIN_ZOOM}/${key}.webp`
    ).then(async (image) => {
      const { data, info } = await sharp(image)
        .raw()
        .toBuffer({ resolveWithObject: true })
      return { pixels: data, channels: info.channels }
    })
    terrainTiles.set(key, tile)
  }
  return tile
}

/** Metres above sea level, decoded from Terrarium-encoded tiles */
export async function elevationAt([lng, lat]: LngLat) {
  const scale = 2 ** TERRAIN_ZOOM * TERRAIN_TILE_SIZE
  const latRadians = (lat * Math.PI) / 180
  const px = Math.floor(((lng + 180) / 360) * scale)
  const py = Math.floor(
    ((1 - Math.asinh(Math.tan(latRadians)) / Math.PI) / 2) * scale
  )
  const { pixels, channels } = await terrainTile(
    Math.floor(px / TERRAIN_TILE_SIZE),
    Math.floor(py / TERRAIN_TILE_SIZE)
  )
  const offset =
    ((py % TERRAIN_TILE_SIZE) * TERRAIN_TILE_SIZE + (px % TERRAIN_TILE_SIZE)) *
    channels
  const [red, green, blue] = pixels.subarray(offset, offset + 3)
  return red * 256 + green + blue / 256 - 32768
}
