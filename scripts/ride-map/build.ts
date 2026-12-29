import { mkdir, writeFile } from "node:fs/promises"
import { buildAccess, buildNetwork } from "./access.ts"
import { buildPlaces } from "./places.ts"
import { buildTrails } from "./trails.ts"

const PUBLIC_DIR = "public/ride-map"
const DATA_DIR = "src/data/rideMap"

async function save(path: string, data: unknown) {
  const json = JSON.stringify(data)
  await writeFile(path, `${json}\n`)
  console.log(`${path}  ${(json.length / 1024).toFixed(0)} KB`)
}

const collection = (features: GeoJSON.Feature[]) => ({
  type: "FeatureCollection",
  features,
})

await Promise.all(
  [PUBLIC_DIR, DATA_DIR].map((dir) => mkdir(dir, { recursive: true }))
)

async function trails() {
  const { features, trails, rides } = await buildTrails()
  await save(`${PUBLIC_DIR}/trails.geojson`, collection(features))
  await save(`${PUBLIC_DIR}/rides.json`, rides)
  await save(`${DATA_DIR}/trails.json`, trails)
}

async function places() {
  await save(`${DATA_DIR}/places.json`, await buildPlaces())
}

async function access() {
  const { access, features } = await buildAccess()
  await save(`${PUBLIC_DIR}/access.geojson`, collection(features))
  await save(`${DATA_DIR}/access.json`, access)
}

async function network() {
  await save(`${PUBLIC_DIR}/network.geojson`, collection(await buildNetwork()))
}

await Promise.all([trails(), places(), access(), network()])
