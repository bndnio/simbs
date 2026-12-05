import {
  createClient as baseCreateClient,
  type ClientConfig,
  type Route,
} from "@prismicio/client"
import { enableAutoPreviews } from "@prismicio/next"
import prismicConfig from "../prismic.config.json"

export const repositoryName = prismicConfig.repositoryName

// The Prismic CLI manages the routes of page types in prismic.config.json and
// drops any others, so the routes of the remaining types live here
const otherRoutes: Route[] = [
  { type: "home_page", path: "/" },
  { type: "post", path: "/news/:uid" },
  // Old page types, until their documents are removed
  { type: "about_page", path: "/about" },
  { type: "advocacy_page", path: "/advocacy" },
  { type: "events_page", path: "/events" },
  { type: "membership_page", path: "/membership" },
  { type: "trails_page", path: "/trails" },
  { type: "blog_home", path: "/news" },
]

export function createClient(config: ClientConfig = {}) {
  const client = baseCreateClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    routes: [...prismicConfig.routes, ...otherRoutes],
    // Cached until the next deploy; draft content bypasses the cache
    fetchOptions: { cache: "force-cache", next: { tags: ["prismic"] } },
    ...config,
  })

  enableAutoPreviews({ client })

  return client
}
