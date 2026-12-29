import type { LngLat, RideLine } from "./types"

export type RideFrame = {
  rider: LngLat
  center: LngLat
  bearing: number
  elevation: number
  pitch: number
}

const SMOOTHING_POINTS = 1
const LOOK_AHEAD_POINTS = 3
const SECONDS_PER_KM = 80
const SHORTEST_RIDE_SECONDS = 15

const LONGITUDE_SQUASH = Math.cos((48.5 * Math.PI) / 180)

function movingAverage(values: number[], reach: number) {
  return values.map((_, i) => {
    const near = values.slice(Math.max(0, i - reach), i + reach + 1)
    return near.reduce((sum, value) => sum + value, 0) / near.length
  })
}

/** Keeps turning the short way, so 359° to 1° isn't a full spin */
function unwindDegrees(degrees: number[]) {
  let turns = 0
  return degrees.map((degree, i) => {
    const step = i ? degree - degrees[i - 1] : 0
    if (step > 180) turns -= 360
    if (step < -180) turns += 360
    return degree + turns
  })
}

/** Which way the camera looks at each point, in degrees from north */
export function rideBearings(points: LngLat[]) {
  const last = points.length - 1
  const headings = points.map((_, i) => {
    const from = Math.min(i, Math.max(0, last - LOOK_AHEAD_POINTS))
    const to = Math.min(last, from + LOOK_AHEAD_POINTS)
    const east = (points[to][0] - points[from][0]) * LONGITUDE_SQUASH
    const north = points[to][1] - points[from][1]
    return (Math.atan2(east, north) * 180) / Math.PI
  })
  return movingAverage(unwindDegrees(headings), 3)
}

export function rideFrames(line: RideLine): RideFrame[] {
  const smoothed = (index: 0 | 1 | 2 | 3, reach: number) =>
    movingAverage(
      line.map((point) => point[index]),
      reach
    )
  const lngs = smoothed(0, SMOOTHING_POINTS)
  const lats = smoothed(1, SMOOTHING_POINTS)
  const elevations = smoothed(2, SMOOTHING_POINTS)
  const pitches = smoothed(3, 3)
  const bearings = rideBearings(line.map(([lng, lat]) => [lng, lat]))

  return line.map(([lng, lat], i) => ({
    rider: [lng, lat],
    center: [lngs[i], lats[i]],
    bearing: bearings[i],
    elevation: elevations[i],
    pitch: pitches[i],
  }))
}

export function frameAt(frames: RideFrame[], progress: number): RideFrame {
  const position = progress * (frames.length - 1)
  const index = Math.min(Math.floor(position), frames.length - 2)
  const t = position - index
  const [a, b] = [frames[index], frames[index + 1]]
  const between = (from: number, to: number) => from + (to - from) * t
  const betweenPoints = (from: LngLat, to: LngLat): LngLat => [
    between(from[0], to[0]),
    between(from[1], to[1]),
  ]
  return {
    rider: betweenPoints(a.rider, b.rider),
    center: betweenPoints(a.center, b.center),
    bearing: between(a.bearing, b.bearing),
    elevation: between(a.elevation, b.elevation),
    pitch: between(a.pitch, b.pitch),
  }
}

export const rideSeconds = (km: number) =>
  Math.max(SHORTEST_RIDE_SECONDS, km * SECONDS_PER_KM)
