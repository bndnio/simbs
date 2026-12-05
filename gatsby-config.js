const linkResolver = require("./src/utils/linkResolver")

module.exports = {
  siteMetadata: {
    title: `SIMBS`,
    keywords: `mountain, bike, biking, mtb, south, vancouver, island, riding`,
    description: `Home of the South Island Mountain Bike Society`,
    author: `Brendon Earl (@bndnio)`,
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    {
      resolve: "gatsby-source-prismic",
      options: {
        repositoryName: "simbs",
        accessToken: process.env.API_KEY,
        linkResolver,
        schemas: require("./src/schemas/index"),
        lang: "*",
        imageImgixParams: {
          auto: "compress,format",
          fit: "max",
          q: 50,
        },
        imagePlaceholderImgixParams: {
          w: 100,
          blur: 15,
          q: 50,
        },
      },
    },
    {
      resolve: "gatsby-plugin-prismic-previews",
      options: {
        repositoryName: "simbs",
        accessToken: process.env.API_KEY,
        lang: "*",
        imageImgixParams: {
          auto: "compress,format",
          fit: "max",
          q: 50,
        },
        imagePlaceholderImgixParams: {
          w: 100,
          blur: 15,
          q: 50,
        },
      },
    },
    {
      resolve: `gatsby-plugin-sass`,
      options: {
        sassOptions: {
          // Silence deprecation warnings coming from spectre.css
          quietDeps: true,
          // gatsby-plugin-sass uses the legacy JS API, and our stylesheets still
          // use @import. Both keep working until Dart Sass 3.0.
          silenceDeprecations: ["legacy-js-api", "import"],
        },
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `gatsby-starter-default`,
        short_name: `starter`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/favicon.png`, // This path is relative to the root of the site.
      },
    },
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
  ],
}
