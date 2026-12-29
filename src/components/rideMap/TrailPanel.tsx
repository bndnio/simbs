import { difficultyNames } from "@/lib/rideMap/difficulty"
import { formatKm } from "@/lib/rideMap/format"
import { stravaMapUrl } from "@/lib/rideMap/links"
import { findTrail } from "@/lib/rideMap/trails"
import type { Area, AreaNews, Trail } from "@/lib/rideMap/types"
import type { RideMapState } from "@/hooks/useRideMapState"
import DifficultyMark from "./DifficultyMark"
import ElevationProfile from "./ElevationProfile"
import NewsList from "./NewsList"
import TrailButtons from "./TrailButtons"

export default function TrailPanel({
  trail,
  area,
  news,
  canRide,
  onRide,
  update,
}: {
  trail: Trail
  area: Area
  news: AreaNews[]
  canRide: boolean
  onRide: () => void
  update: (changes: Partial<RideMapState>) => void
}) {
  const leadsTo = trail.leadsTo.flatMap((id) => findTrail(id) ?? [])

  return (
    <>
      <button
        type="button"
        className="ride-back"
        onClick={() => update({ trail: null })}
      >
        {area.name}
      </button>
      <h1>{trail.name}</h1>
      <p className="trail-rating">
        <DifficultyMark difficulty={trail.difficulty} />
        {difficultyNames[trail.difficulty]}
      </p>
      <dl className="trail-stats">
        <div>
          <dt>Length</dt>
          <dd>{formatKm(trail.km)}</dd>
        </div>
        <div>
          <dt>High point</dt>
          <dd>{trail.high} m</dd>
        </div>
        <div>
          <dt>High to low</dt>
          <dd>{trail.high - trail.low} m</dd>
        </div>
      </dl>
      <ElevationProfile trail={trail} />
      <button
        type="button"
        className="ride-button"
        onClick={onRide}
        disabled={!canRide}
      >
        Ride it from the saddle
      </button>
      <p className="ride-panel__note">
        Shown from the higher end down. Check the signed direction and current
        conditions before you ride it for real.
      </p>
      {leadsTo.length > 0 && (
        <section>
          <h3>From the bottom, turn onto</h3>
          <TrailButtons trails={leadsTo} update={update} />
        </section>
      )}
      <NewsList news={news} />
      <p className="ride-links">
        {area.trailforksUrl && (
          <a href={area.trailforksUrl} target="_blank" rel="noopener">
            Conditions on Trailforks
          </a>
        )}
        <a href={stravaMapUrl(trail.center)} target="_blank" rel="noopener">
          Where Strava riders go
        </a>
      </p>
    </>
  )
}
