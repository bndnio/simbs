import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  sassOptions: {
    // Silence deprecation warnings coming from spectre.css
    quietDeps: true,
    // Our stylesheets still use @import, which works until Dart Sass 3.0
    silenceDeprecations: ["import"],
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [{ loader: "@svgr/webpack", options: { svgo: false } }],
        as: "*.js",
      },
    },
  },
  async redirects() {
    const redirects = {
      "/home": "/",
      // Membership and donation platforms
      "/join": "https://www.joinit.org/o/simbs",
      "/join-single": "/join-adult",
      "/join-adult": "https://www.joinit.org/o/simbs/XhiD2MKdKvTDMYKsR",
      "/join-family": "/join",
      "/join-youth-child": "https://www.joinit.org/o/simbs/yrDFfL6W6iqBG6F8A",
      "/donate": "https://www.trailforks.com/region/victoria/karma/?did=185",
      "/roses": "https://checkout.square.site/buy/JHBSYUGHMLMVQCIXUHQP7U7B",
      // Pages from the previous site
      "/simbs-membership": "/membership",
      "/where-to-ride/:path*": "/trails",
      "/about-simbs": "/about",
      "/contact-us": "/about",
      "/trail-maintenance-days": "/events",
    }
    return Object.entries(redirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
}

export default nextConfig
