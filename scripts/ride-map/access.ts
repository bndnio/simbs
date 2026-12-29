import { areas } from "../../src/lib/rideMap/areas.ts"
import { arrivals } from "../../src/lib/rideMap/arrivals.ts"
import type {
  AccessLeg,
  Area,
  AreaAccess,
  BusAccess,
  LngLat,
} from "../../src/lib/rideMap/types.ts"
import { metresBetween, roundPoint, simplify } from "./geo.ts"
import { bikeRoute, carRoute, overpass } from "./sources.ts"

const LINE_TOLERANCE = 0.00006
const LONGEST_BIKE_APPROACH_METRES = 55_000
const AREAS_AT_ONCE = 2
const BRENTWOOD_BAY_DOCK: LngLat = [-123.4673, 48.5773]
const MILL_BAY_DOCK: LngLat = [-123.5178, 48.614]

// Stops chosen from BC Transit's schedule data: the nearest one to each
// trailhead with regular service
const BUS_STOPS: Record<string, Omit<BusAccess, "lastLeg">> = {
  hartland: {
    stop: "Benvenuto Ave at Tod Inlet Trail",
    point: [-123.46423, 48.56249],
    routes: [{ number: "75", name: "Saanichton / Royal Oak / Downtown" }],
  },
  partridge: {
    stop: "Benvenuto Ave at Tod Inlet Trail",
    point: [-123.46423, 48.56249],
    routes: [{ number: "75", name: "Saanichton / Royal Oak / Downtown" }],
  },
  "jordie-lunn": {
    stop: "Westhills Exchange",
    point: [-123.53375, 48.44501],
    routes: [
      { number: "38", name: "Royal Oak Exch / Westhills Exch" },
      { number: "46", name: "Dockyard / Westhills Exch" },
      { number: "51X", name: "Westhills Exch / UVic Express" },
    ],
  },
  harbourview: {
    stop: "Sooke Rd at Harbourview",
    point: [-123.66694, 48.39106],
    routes: [{ number: "61", name: "Sooke / Langford / Downtown" }],
  },
  thetis: {
    stop: "Six Mile Rd at Thetis Lake",
    point: [-123.46732, 48.4628],
    routes: [{ number: "53", name: "Vic General / Langford Exch" }],
  },
  "bear-mountain": {
    stop: "Bear Mountain Pky at Country Club Way",
    point: [-123.53071, 48.47593],
    routes: [{ number: "52", name: "Colwood Exch / Bear Mountain" }],
  },
}
BUS_STOPS.parkdale = BUS_STOPS["jordie-lunn"]

const lineFeature = (
  properties: Record<string, string>,
  line: LngLat[]
): GeoJSON.Feature => ({
  type: "Feature",
  properties,
  geometry: {
    type: "LineString",
    coordinates: simplify(line, LINE_TOLERANCE).map(roundPoint),
  },
})

function crossesSaanichInlet(line: LngLat[]) {
  return [BRENTWOOD_BAY_DOCK, MILL_BAY_DOCK].every((dock) =>
    line.some((point) => metresBetween(point, dock) < 400)
  )
}

function withFerry({ leg, line }: { leg: AccessLeg; line: LngLat[] }) {
  return crossesSaanichInlet(line) ? { ...leg, millBayFerry: true } : leg
}

async function areaAccess(area: Area) {
  const stop = BUS_STOPS[area.id]
  const from: AreaAccess["from"] = {}
  const features: GeoJSON.Feature[] = []

  for (const arrival of arrivals) {
    const ids = { from: arrival.id, area: area.id }
    const bikeable =
      metresBetween(arrival.point, area.trailhead) <
      LONGEST_BIKE_APPROACH_METRES
    const [bike, car] = await Promise.all([
      bikeable ? bikeRoute(arrival.point, area.trailhead) : null,
      carRoute(arrival.point, area.trailhead),
    ])
    from[arrival.id] = {
      bike: bike && withFerry(bike),
      car: withFerry(car),
    }
    if (bike) features.push(lineFeature({ ...ids, mode: "bike" }, bike.line))
    features.push(lineFeature({ ...ids, mode: "car" }, car.line))
  }

  let bus: BusAccess | null = null
  if (stop) {
    const last = await bikeRoute(stop.point, area.trailhead)
    bus = { ...stop, lastLeg: last.leg }
    features.push(lineFeature({ area: area.id, mode: "bus" }, last.line))
  }
  return { access: { bus, from }, features }
}

export async function buildAccess() {
  const access: Record<string, AreaAccess> = {}
  const features: GeoJSON.Feature[] = []
  const waiting = [...areas]

  const worker = async () => {
    for (let area = waiting.shift(); area; area = waiting.shift()) {
      const result = await areaAccess(area)
      access[area.id] = result.access
      features.push(...result.features)
    }
  }
  await Promise.all(Array.from({ length: AREAS_AT_ONCE }, worker))
  return { access, features }
}

const GREENWAYS: Record<number, string> = {
  2202881: "Galloping Goose",
  2202882: "Lochside Trail",
  2654781: "Cowichan Valley Trail",
  951580: "E&N Rail Trail",
}

export async function buildNetwork(): Promise<GeoJSON.Feature[]> {
  const ids = Object.keys(GREENWAYS).join(",")
  const [relations, ferries] = await Promise.all([
    overpass(`rel(id:${ids});out geom;`),
    overpass(
      'way["route"="ferry"]["duration"]["name"~"↔"](48.38,-123.65,48.75,-123.1);out tags geom;'
    ),
  ])
  const toLine = (points: { lon: number; lat: number }[]) =>
    points.map(({ lon, lat }): LngLat => [lon, lat])

  return [
    ...relations.map((relation): GeoJSON.Feature => ({
      type: "Feature",
      properties: { kind: "greenway", name: GREENWAYS[relation.id] },
      geometry: {
        type: "MultiLineString",
        coordinates: (relation.members ?? [])
          .filter((member) => member.type === "way" && member.geometry)
          .map((member) =>
            simplify(toLine(member.geometry!), LINE_TOLERANCE).map(roundPoint)
          ),
      },
    })),
    ...ferries.map((ferry) =>
      lineFeature(
        { kind: "ferry", name: ferry.tags!.name },
        toLine(ferry.geometry!)
      )
    ),
  ]
}
