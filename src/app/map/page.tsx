import { Suspense } from "react"
import { Overpass } from "next/font/google"
import RideMap from "@/components/rideMap/RideMap"
import { getAllPosts, getSingleton } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { areas } from "@/lib/rideMap/areas"
import { rideNews, sponsorPlaces } from "@/lib/rideMap/siteContent"

const roadSignFont = Overpass({
  subsets: ["latin"],
  variable: "--font-road-sign",
})

export const metadata = pageMetadata({
  path: "/map",
  title: "Ride Victoria map",
  description:
    "Plan a mountain bike trip to Victoria, BC: riding areas, trails, how to get there by bike, bus or car, bike shops, swims and après.",
})

function AreaIndex() {
  return (
    <div className="ride-map">
      <div className="ride-map__stage" />
      <div className="ride-panel">
        <h1>Ride Victoria</h1>
        {areas.map((area) => (
          <section key={area.id}>
            <h2>{area.name}</h2>
            <p>{area.description}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

export default async function MapPage() {
  const [posts, sponsors] = await Promise.all([
    getAllPosts(),
    getSingleton("sponsors"),
  ])

  return (
    <main className={roadSignFont.variable}>
      <Suspense fallback={<AreaIndex />}>
        <RideMap
          news={rideNews(posts)}
          sponsorPlaceIds={sponsorPlaces(sponsors.data.sponsor)}
        />
      </Suspense>
    </main>
  )
}
