import {
  createClient as baseCreateClient,
  type ClientConfig,
} from "@prismicio/client"
import { enableAutoPreviews } from "@prismicio/next"
import prismicConfig from "../prismic.config.json"

export const repositoryName = prismicConfig.repositoryName

export function createClient(config: ClientConfig = {}) {
  const client = baseCreateClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    routes: prismicConfig.routes,
    // Cached until the next deploy; draft content bypasses the cache
    fetchOptions: { cache: "force-cache", next: { tags: ["prismic"] } },
    ...config,
  })

  enableAutoPreviews({ client })

  return client
}
