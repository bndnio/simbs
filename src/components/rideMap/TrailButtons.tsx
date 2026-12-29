import { formatKm } from "@/lib/rideMap/format"
import type { Trail } from "@/lib/rideMap/types"
import type { RideMapState } from "@/hooks/useRideMapState"
import DifficultyMark from "./DifficultyMark"

export default function TrailButtons({
  trails,
  update,
}: {
  trails: Trail[]
  update: (changes: Partial<RideMapState>) => void
}) {
  return (
    <ul className="ride-list">
      {trails.map((trail) => (
        <li key={trail.id}>
          <button type="button" onClick={() => update({ trail: trail.id })}>
            <DifficultyMark difficulty={trail.difficulty} />
            <span>{trail.name}</span>
            <small>{formatKm(trail.km)}</small>
          </button>
        </li>
      ))}
    </ul>
  )
}
