import { asText, type Content } from "@prismicio/client"
import { areas } from "./areas"
import { places, trails } from "./trails"
import type { AreaNews, Place } from "./types"

const MAX_POSTS = 3
// Trail names in posts are nearly always Hartland's
const SIMBS_NEWS_AREA = "hartland"

export type RideNews = {
  areas: Record<string, AreaNews[]>
  trails: Record<string, AreaNews[]>
}

export function rideNews(posts: Content.PostDocument[]): RideNews {
  const news = posts.map(({ uid, data }) => ({
    uid,
    title: asText(data.title),
  }))
  const mentioning = (keywords: string[]) =>
    news
      .filter(({ title }) =>
        keywords.some((keyword) =>
          title.toLowerCase().includes(keyword.toLowerCase())
        )
      )
      .slice(0, MAX_POSTS)

  const trailNews = trails
    .filter((trail) => trail.area === SIMBS_NEWS_AREA)
    .map((trail) => [trail.id, mentioning([trail.name])] as const)
    .filter(([, found]) => found.length)

  return {
    areas: Object.fromEntries(
      areas.map((area) => [area.id, mentioning(area.newsKeywords)])
    ),
    trails: Object.fromEntries(trailNews),
  }
}

const shopName = (name: string) =>
  name
    .toLowerCase()
    .replace(
      /\b(bicycles?|bikes?|cycles?|brewing|company|pizza|the|shop)\b/g,
      ""
    )
    .trim()

function hostOf(url: string | undefined) {
  if (!url || !URL.canParse(url)) return null
  return new URL(url).hostname.replace(/^www\./, "")
}

type Sponsor = Content.SponsorsDocumentData["sponsor"][number]

function isSponsor(place: Place, { name, link }: Sponsor) {
  const sponsorHost = "url" in link ? hostOf(link.url) : null
  if (sponsorHost && sponsorHost === hostOf(place.website)) return true
  return Boolean(name) && shopName(name!) === shopName(place.name)
}

export const sponsorPlaces = (sponsors: Sponsor[]) =>
  places
    .filter((place) => sponsors.some((sponsor) => isSponsor(place, sponsor)))
    .map((place) => place.id)
