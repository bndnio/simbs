import type { Trail } from "@/lib/rideMap/types"

const WIDTH = 300
const HEIGHT = 70

export default function ElevationProfile({
  trail,
  progress,
}: {
  trail: Trail
  progress?: number
}) {
  const { profile, high, low } = trail
  const range = Math.max(30, high - low)
  const x = (index: number) => (index / (profile.length - 1)) * WIDTH
  const y = (metres: number) =>
    HEIGHT - 6 - ((metres - low) / range) * (HEIGHT - 14)
  const ridge = profile.map((metres, i) => `${x(i)},${y(metres)}`).join(" ")

  return (
    <svg
      className="elevation-profile"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={`Elevation from ${profile[0]} m to ${profile.at(-1)} m, highest ${high} m, lowest ${low} m`}
    >
      <polygon points={`0,${HEIGHT} ${ridge} ${WIDTH},${HEIGHT}`} />
      <polyline points={ridge} />
      {progress != null && (
        <line x1={progress * WIDTH} x2={progress * WIDTH} y1="0" y2={HEIGHT} />
      )}
    </svg>
  )
}
