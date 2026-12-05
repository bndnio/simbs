import linkResolver from "./linkResolver"
import PostTemplate from "../templates/post"

// Shared Prismic preview configuration used by gatsby-browser.js and gatsby-ssr.js
export const repositoryConfigs = [
  {
    repositoryName: "simbs",
    linkResolver,
    // Unpublished documents of these types render with the given template
    componentResolver: {
      post: PostTemplate,
    },
  },
]
