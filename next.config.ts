import type { NextConfig } from "next"

const nextConfig: NextConfig = {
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
    // Membership and donation platforms. These are temporary, so browsers don't
    // keep sending people to the old one if we ever switch.
    const services = {
      "/join": "https://www.joinit.org/o/simbs",
      "/join-single": "/join-adult",
      "/join-adult": "https://www.joinit.org/o/simbs/XhiD2MKdKvTDMYKsR",
      "/join-family": "/join",
      "/join-youth-child": "https://www.joinit.org/o/simbs/yrDFfL6W6iqBG6F8A",
      "/donate": "https://www.trailforks.com/region/victoria/karma/?did=185",
      "/roses": "https://checkout.square.site/buy/JHBSYUGHMLMVQCIXUHQP7U7B",
    }
    const oldPages = {
      "/home": "/",
      // Pages from the previous site
      "/simbs-membership": "/membership",
      "/where-to-ride/:path*": "/trails",
      "/about-simbs": "/about",
      "/contact-us": "/about",
      "/trail-maintenance-days": "/events",
    }
    const toRedirects = (paths: Record<string, string>, permanent: boolean) =>
      Object.entries(paths).map(([source, destination]) => ({
        source,
        destination,
        permanent,
      }))
    return [...toRedirects(services, false), ...toRedirects(oldPages, true)]
  },
}

export default nextConfig
