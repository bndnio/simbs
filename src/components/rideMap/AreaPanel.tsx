import { useState } from "react"
import { arrivals } from "@/lib/rideMap/arrivals"
import { difficultyNames } from "@/lib/rideMap/difficulty"
import { formatKm, formatMinutes } from "@/lib/rideMap/format"
import { travelIcons, travelNames } from "@/lib/rideMap/icons"
import {
  directionsUrl,
  stravaMapUrl,
  trailforksRouteWidgetUrl,
} from "@/lib/rideMap/links"
import { access, type Trip } from "@/lib/rideMap/planner"
import { trailsIn } from "@/lib/rideMap/trails"
import type {
  Area,
  AreaNews,
  FeaturedRoute,
  TravelMode,
} from "@/lib/rideMap/types"
import { travelModes, type RideMapState } from "@/hooks/useRideMapState"
import Icon from "./Icon"
import NewsList from "./NewsList"
import TrailButtons from "./TrailButtons"

type Update = (changes: Partial<RideMapState>) => void

function travelSummary(area: Area, from: string, by: TravelMode) {
  const { bus, from: legs } = access[area.id]
  if (by === "bus") {
    if (!bus || from === "nanaimo") return "No useful service from here"
    const numbers = bus.routes.map((route) => route.number).join(", ")
    return `Route ${numbers} to ${bus.stop}, then ${formatKm(bus.lastLeg.km)} by bike`
  }
  const leg = legs[from][by]
  if (!leg) return "Too far to ride to in a day"
  const climb = leg.climb ? `, ${leg.climb} m up` : ""
  const ferry = leg.millBayFerry ? ", plus waiting for the Mill Bay ferry" : ""
  return `${formatMinutes(leg.minutes)}, ${formatKm(leg.km)}${climb}${ferry}`
}

function GettingThere({
  area,
  trip,
  update,
}: {
  area: Area
  trip: Trip
  update: Update
}) {
  const arrival = arrivals.find(({ id }) => id === trip.from)!
  return (
    <section>
      <h3>From {arrival.name}</h3>
      <ul className="travel-options">
        {travelModes.map((mode) => (
          <li key={mode}>
            <button
              type="button"
              aria-pressed={mode === trip.by}
              onClick={() => update({ by: mode })}
            >
              <Icon path={travelIcons[mode]} />
              <strong>{travelNames[mode]}</strong>
              <span>{travelSummary(area, trip.from, mode)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="ride-links">
        <a
          href={directionsUrl(arrival.point, area.trailhead, trip.by)}
          target="_blank"
          rel="noopener"
        >
          Directions to {area.trailheadName}
        </a>
      </p>
    </section>
  )
}

function CommunityRoutes({ routes }: { routes: FeaturedRoute[] }) {
  const [openId, setOpenId] = useState<number | null>(null)
  if (!routes.length) return null
  return (
    <section>
      <h3>Routes picked by SIMBS</h3>
      <ul className="ride-list">
        {routes.map(({ trailforksId, name, level }) => {
          const open = openId === trailforksId
          return (
            <li key={trailforksId}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : trailforksId)}
              >
                <span>{name}</span>
                <small>{level}</small>
              </button>
              {open && (
                <iframe
                  className="trailforks-route"
                  src={trailforksRouteWidgetUrl(trailforksId)}
                  title={`${name} on Trailforks`}
                />
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function TrailList({ area, update }: { area: Area; update: Update }) {
  const trails = trailsIn(area.id)
  if (!trails.length) return null
  return (
    <section>
      <h3>{trails.length} mapped trails</h3>
      <TrailButtons trails={trails} update={update} />
      {trails.some((trail) => trail.difficulty === "unrated") && (
        <p className="ride-panel__note">
          {difficultyNames.unrated} trails have no difficulty in OpenStreetMap.
          Check Trailforks before you drop in.
        </p>
      )}
    </section>
  )
}

export default function AreaPanel({
  area,
  trip,
  news,
  update,
}: {
  area: Area
  trip: Trip
  news: AreaNews[]
  update: Update
}) {
  return (
    <>
      <button
        type="button"
        className="ride-back"
        onClick={() => update({ area: null, trail: null })}
      >
        All riding areas
      </button>
      <h1>{area.name}</h1>
      <p className="ride-panel__lead">{area.tagline}</p>
      <p>{area.description}</p>
      <p className="ride-panel__note">Looked after by {area.steward}</p>

      <GettingThere area={area} trip={trip} update={update} />

      <section>
        <h3>Good to know</h3>
        <ul className="ride-notes">
          {area.goodToKnow.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <CommunityRoutes routes={area.routes} key={area.id} />
      <TrailList area={area} update={update} />

      <NewsList news={news} />

      <p className="ride-links">
        {area.trailforksUrl && (
          <a href={area.trailforksUrl} target="_blank" rel="noopener">
            Conditions on Trailforks
          </a>
        )}
        {area.kind !== "future" && (
          <a
            href={stravaMapUrl(area.camera.center)}
            target="_blank"
            rel="noopener"
          >
            Where Strava riders go
          </a>
        )}
        {area.links.map(({ label, href }) => (
          <a href={href} key={href}>
            {label}
          </a>
        ))}
      </p>
    </>
  )
}
