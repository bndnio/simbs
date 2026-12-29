import { useState } from "react"
import { arrivals } from "@/lib/rideMap/arrivals"
import { levelNames, riderLevels } from "@/lib/rideMap/difficulty"
import { travelIcons, travelNames } from "@/lib/rideMap/icons"
import { suggestAreas, type Trip } from "@/lib/rideMap/planner"
import { places, trails } from "@/lib/rideMap/trails"
import { findArea } from "@/lib/rideMap/areas"
import {
  travelModes,
  tripLengths,
  type RideMapState,
} from "@/hooks/useRideMapState"
import Choice from "./Choice"
import DifficultyMark from "./DifficultyMark"
import Icon from "./Icon"

type Update = (changes: Partial<RideMapState>) => void

const MAX_RESULTS = 8
const BUS_NOTE =
  "You may need to change buses, and the directions link plans that for you. Rack space isn't guaranteed, and some racks only fit tires up to 2 inches. E-bikes must weigh under 25 kg, with the lithium battery carried on board."

const tripLengthNames: Record<number, string> = {
  2: "2 hours",
  4: "Half a day",
  8: "All day",
}

function Search({ update }: { update: Update }) {
  const [query, setQuery] = useState("")
  const wanted = query.trim().toLowerCase()
  const matches = <Item extends { name: string }>(items: Item[]) =>
    items.filter((item) => item.name.toLowerCase().includes(wanted))
  const foundTrails = wanted.length > 1 ? matches(trails) : []
  const foundPlaces = wanted.length > 1 ? matches(places) : []

  return (
    <div className="ride-search">
      <label htmlFor="ride-search">Find a trail or place</label>
      <input
        id="ride-search"
        type="search"
        placeholder="Torpedo Run"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {wanted.length > 1 && (
        <ul className="ride-list">
          {foundTrails.slice(0, MAX_RESULTS).map((trail) => (
            <li key={trail.id}>
              <button
                type="button"
                onClick={() => update({ area: trail.area, trail: trail.id })}
              >
                <DifficultyMark difficulty={trail.difficulty} />
                <span>{trail.name}</span>
                <small>{findArea(trail.area)?.name}</small>
              </button>
            </li>
          ))}
          {foundPlaces.slice(0, MAX_RESULTS).map((place) => (
            <li key={place.id}>
              <button type="button" onClick={() => update({ place: place.id })}>
                <span>{place.name}</span>
              </button>
            </li>
          ))}
          {!foundTrails.length && !foundPlaces.length && (
            <li className="ride-list__empty">
              Nothing on this map by that name.
            </li>
          )}
        </ul>
      )}
    </div>
  )
}

export default function TripPlanner({
  trip,
  update,
}: {
  trip: Trip
  update: Update
}) {
  const arrival = arrivals.find(({ id }) => id === trip.from)!
  const suggestions = suggestAreas(trip)

  return (
    <>
      <h1>Ride Victoria</h1>
      <p className="ride-panel__lead">
        Tell us how you’re getting here and what you like to ride. The signpost
        points the way.
      </p>

      <div className="ride-planner">
        <label className="ride-select" htmlFor="ride-from">
          <span>Starting from</span>
          <select
            id="ride-from"
            value={trip.from}
            onChange={(event) => update({ from: event.target.value })}
          >
            {arrivals.map(({ id, name }) => (
              <option value={id} key={id}>
                {name}
              </option>
            ))}
          </select>
          <small>{arrival.detail}</small>
        </label>
        <Choice
          legend="Getting to the trails"
          name="by"
          value={trip.by}
          onChange={(by) => update({ by })}
          options={travelModes.map((mode) => ({
            value: mode,
            label: (
              <>
                <Icon path={travelIcons[mode]} />
                {travelNames[mode]}
              </>
            ),
          }))}
        />
        <Choice
          legend="You ride"
          name="level"
          value={trip.level}
          onChange={(level) => update({ level })}
          options={riderLevels.map((level) => ({
            value: level,
            label: (
              <>
                <DifficultyMark difficulty={level} />
                {levelNames[level]}
              </>
            ),
          }))}
        />
        <Choice
          legend="Time you have, door to door"
          name="hours"
          value={trip.hours}
          onChange={(hours) => update({ hours })}
          options={tripLengths.map((hours) => ({
            value: hours,
            label: tripLengthNames[hours],
          }))}
        />
      </div>

      <h2>Where to go</h2>
      <ol className="signpost">
        {suggestions.map(({ area, verdict, fits }, i) => (
          <li key={area.id}>
            <button
              type="button"
              className={`plank ${fits ? "" : "plank--faded"} ${i === 0 && fits ? "plank--best" : ""}`}
              onClick={() => update({ area: area.id })}
            >
              <span className="plank__name">{area.name}</span>
              <span className="plank__levels">
                {area.levels.map((level) => (
                  <DifficultyMark difficulty={level} key={level} />
                ))}
              </span>
              <span className="plank__verdict">{verdict}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="ride-panel__note">
        {trip.by === "bus" ? BUS_NOTE : arrival.tip}
      </p>

      <Search update={update} />
    </>
  )
}
