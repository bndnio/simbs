import type { LngLat } from "../../src/lib/rideMap/types.ts"

const EARTH_RADIUS_M = 6371008.8
const radians = (degrees: number) => (degrees * Math.PI) / 180

export function metresBetween([lng1, lat1]: LngLat, [lng2, lat2]: LngLat) {
  const dLat = radians(lat2 - lat1)
  const dLng = radians(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(a))
}

export function pointAt(
  [lng, lat]: LngLat,
  bearing: number,
  metres: number
): LngLat {
  const north = (metres * Math.cos(radians(bearing))) / EARTH_RADIUS_M
  const east = (metres * Math.sin(radians(bearing))) / EARTH_RADIUS_M
  const degrees = 180 / Math.PI
  return [
    lng + (east * degrees) / Math.cos(radians(lat)),
    lat + north * degrees,
  ]
}

export function lineMetres(line: LngLat[]) {
  let total = 0
  for (let i = 1; i < line.length; i++)
    total += metresBetween(line[i - 1], line[i])
  return total
}

export function pointsEvery(line: LngLat[], stepMetres: number): LngLat[] {
  const steps = Math.max(1, Math.round(lineMetres(line) / stepMetres))
  return evenlySpaced(line, steps + 1)
}

export function evenlySpaced(line: LngLat[], count: number): LngLat[] {
  const total = lineMetres(line)
  const points: LngLat[] = []
  let segment = 1
  let walked = 0
  for (let i = 0; i < count; i++) {
    const target = (total * i) / (count - 1)
    let length = metresBetween(line[segment - 1], line[segment])
    while (walked + length < target && segment < line.length - 1) {
      walked += length
      segment++
      length = metresBetween(line[segment - 1], line[segment])
    }
    const t = length ? Math.min(1, (target - walked) / length) : 0
    const [a, b] = [line[segment - 1], line[segment]]
    points.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  return points
}

/** Douglas-Peucker, with the tolerance in degrees of latitude */
export function simplify(line: LngLat[], tolerance: number): LngLat[] {
  if (line.length < 3) return line
  const squash = Math.cos(radians(line[0][1]))
  const [ax, ay] = [line[0][0] * squash, line[0][1]]
  const [bx, by] = [line.at(-1)![0] * squash, line.at(-1)![1]]
  const span = (bx - ax) ** 2 + (by - ay) ** 2
  let farthest = 0
  let index = 0
  for (let i = 1; i < line.length - 1; i++) {
    const [px, py] = [line[i][0] * squash, line[i][1]]
    const t = span
      ? Math.max(
          0,
          Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / span)
        )
      : 0
    const distance = Math.hypot(
      px - ax - t * (bx - ax),
      py - ay - t * (by - ay)
    )
    if (distance > farthest) [farthest, index] = [distance, i]
  }
  if (farthest <= tolerance) return [line[0], line.at(-1)!]
  return [
    ...simplify(line.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(line.slice(index), tolerance),
  ]
}

export const roundPoint = ([lng, lat]: LngLat): LngLat => [
  Number(lng.toFixed(5)),
  Number(lat.toFixed(5)),
]

/** Joins segments whose ends touch, and returns the longest resulting line */
export function longestChain(segments: LngLat[][], gapMetres = 25): LngLat[] {
  const remaining = segments.map((segment) => [...segment])
  const chains: LngLat[][] = []
  while (remaining.length) {
    let chain = remaining.shift()!
    for (let joined = true; joined;) {
      joined = false
      for (let i = 0; i < remaining.length; i++) {
        const next = remaining[i]
        const touches = (a: LngLat, b: LngLat) =>
          metresBetween(a, b) < gapMetres
        if (touches(chain.at(-1)!, next[0])) chain = [...chain, ...next]
        else if (touches(chain.at(-1)!, next.at(-1)!))
          chain = [...chain, ...next.toReversed()]
        else if (touches(chain[0], next.at(-1)!)) chain = [...next, ...chain]
        else if (touches(chain[0], next[0]))
          chain = [...next.toReversed(), ...chain]
        else continue
        remaining.splice(i, 1)
        joined = true
        break
      }
    }
    chains.push(chain)
  }
  return chains.sort((a, b) => lineMetres(b) - lineMetres(a))[0]
}
