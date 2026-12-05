import { lazy } from "react"
import linkResolver from "./linkResolver"

// Shared Prismic preview configuration used by gatsby-browser.js and gatsby-ssr.js
export const repositoryConfigs = [
  {
    repositoryName: "simbs",
    linkResolver,
    // Unpublished documents of these types render with the given template
    componentResolver: {
      post: lazy(() => import("../templates/post")),
    },
  },
]
