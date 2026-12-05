import {
  createClient as baseCreateClient,
  type ClientConfig,
} from "@prismicio/client"
import prismicConfig from "../prismic.config.json"

export const repositoryName = prismicConfig.repositoryName

export function createClient(config: ClientConfig = {}) {
  return baseCreateClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    routes: prismicConfig.routes,
    ...config,
  })
}
