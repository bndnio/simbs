const path = require("path")

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions

  // Query all Posts with their IDs and template data.
  const pages = await graphql(`
    {
      allPrismicPost {
        nodes {
          uid
        }
      }
    }
  `)

  const pageTemplates = {
    post: path.resolve(__dirname, "src/templates/post.jsx"),
  }

  // Create pages for each Post in Prismic
  pages.data.allPrismicPost.nodes.forEach((node) => {
    createPage({
      path: `/news/${node.uid}`,
      component: pageTemplates.post,
      context: {
        uid: node.uid,
      },
    })
  })
}

// Import .svg files as React components (e.g. the logos in src/images) using
// SVGR, and keep Gatsby's default asset handling for all other images
exports.onCreateWebpackConfig = ({ stage, rules, getConfig, actions }) => {
  if (
    !["develop", "develop-html", "build-html", "build-javascript"].includes(
      stage
    )
  ) {
    return
  }

  const config = getConfig()
  const imagesRule = rules.images()
  const imagesTest = imagesRule.test.toString()

  config.module.rules = [
    ...config.module.rules.filter(
      (rule) => !rule.test || rule.test.toString() !== imagesTest
    ),
    {
      ...imagesRule,
      test: new RegExp(imagesTest.replace("svg|", "").slice(1, -1)),
    },
    {
      test: /\.svg$/,
      use: [{ loader: "@svgr/webpack", options: { svgo: false } }],
    },
  ]
  actions.replaceWebpackConfig(config)
}
