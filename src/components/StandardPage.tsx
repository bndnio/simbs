import { asText } from "@prismicio/client"
import { getPreviewRef } from "@prismicio/next"
import { SliceZone } from "@prismicio/react"
import { getSingleton } from "@/lib/content"
import { imageUrl } from "@/lib/images"
import { pageMetadata } from "@/lib/metadata"
import { components } from "@/slices"
import Banner from "./Banner"
import RichText from "./RichText"

// Each of these pages is still its own singleton type in Prismic
const pages = {
  about: { type: "about_page", title: "About" },
  advocacy: { type: "advocacy_page", title: "Advocacy" },
  events: { type: "events_page", title: "Events" },
  membership: { type: "membership_page", title: "Membership" },
  trails: { type: "trails_page", title: "Trails" },
} as const

type Slug = keyof typeof pages

export function standardPageMetadata(slug: Slug) {
  return pageMetadata({ path: `/${slug}`, title: pages[slug].title })
}

export default async function StandardPage({ slug }: { slug: Slug }) {
  const { data } = await getSingleton(pages[slug].type, await getPreviewRef())

  return (
    <main>
      <div className={`${slug}-header`}>
        <Banner
          url={imageUrl(data.image)}
          title={asText(data.title)}
          subtitle={asText(data.subtitle)}
        />
        <div className="container">
          <RichText field={data.description} />
        </div>
      </div>
      <SliceZone slices={data.body} components={components} />
    </main>
  )
}
