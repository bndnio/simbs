import { arrivals } from "@/lib/rideMap/arrivals"
import { placeIcons, placeNames } from "@/lib/rideMap/icons"
import { directionsUrl } from "@/lib/rideMap/links"
import type { Trip } from "@/lib/rideMap/planner"
import type { Place } from "@/lib/rideMap/types"
import type { RideMapState } from "@/hooks/useRideMapState"
import Icon from "./Icon"

export default function PlacePanel({
  place,
  trip,
  sponsor,
  backTo,
  update,
}: {
  place: Place
  trip: Trip
  sponsor: boolean
  backTo: string
  update: (changes: Partial<RideMapState>) => void
}) {
  const arrival = arrivals.find(({ id }) => id === trip.from)!
  return (
    <>
      <button
        type="button"
        className="ride-back"
        onClick={() => update({ place: null })}
      >
        {backTo}
      </button>
      <h1>{place.name}</h1>
      <p className="trail-rating">
        <Icon path={placeIcons[place.category]} />
        {placeNames[place.category]}
      </p>
      {sponsor && (
        <p className="sponsor-tag">SIMBS sponsor. Say thanks when you visit.</p>
      )}
      {place.note && <p>{place.note}</p>}
      {place.rentals && (
        <p>
          Rents bikes. Call ahead to check they have a mountain bike for you.
        </p>
      )}
      <p className="ride-links">
        <a
          href={directionsUrl(arrival.point, place.point, trip.by)}
          target="_blank"
          rel="noopener"
        >
          Directions from {arrival.name}
        </a>
        {place.website && (
          <a href={place.website} target="_blank" rel="noopener">
            Website
          </a>
        )}
      </p>
    </>
  )
}
