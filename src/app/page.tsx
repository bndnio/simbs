import { asLinkAttrs, asText, type Content } from "@prismicio/client"
import { getPreviewRef } from "@prismicio/next"
import { SliceZone } from "@prismicio/react"
import { getLatestPosts, getSingleton } from "@/lib/content"
import { imageUrl } from "@/lib/images"
import { pageMetadata } from "@/lib/metadata"
import { toPostSummary, type PostSummary } from "@/lib/posts"
import { components } from "@/slices"
import { BannerBackground } from "@/components/Banner"
import PostCards from "@/components/PostCards"

type Sponsor = Content.SponsorsDocumentData["sponsor"][number]

export async function generateMetadata() {
  const home = await getSingleton("home_page", await getPreviewRef())
  return pageMetadata({
    path: "/",
    title: "Home",
    description: asText(home.data.subtitle),
  })
}

function HomeHero({ home }: { home: Content.HomePageDocument }) {
  return (
    <div className="home-header">
      <BannerBackground hero url={imageUrl(home.data.banner)}>
        <div className="banner-content">
          <div className="banner-content-unit">
            <h1>{asText(home.data.title)}</h1>
            <p className="h4">{asText(home.data.subtitle)}</p>
            <a
              className="btn btn-clr"
              href={asLinkAttrs(home.data.cta_link).href}
              target="_blank"
            >
              {asText(home.data.cta_text)}
            </a>
          </div>
        </div>
      </BannerBackground>
    </div>
  )
}

function HomeSponsor({ sponsor }: { sponsor: Sponsor }) {
  const logo = (
    <img
      src={imageUrl(sponsor.logo) ?? undefined}
      alt={sponsor.logo.alt ?? undefined}
    />
  )
  if (sponsor.link.link_type !== "Web") return logo

  const { href, target } = asLinkAttrs(sponsor.link)
  return (
    <a href={href} rel="noopener" target={target}>
      {logo}
    </a>
  )
}

function HomeSponsors({
  title,
  sponsors,
}: {
  title: Content.HomePageDocumentData["sponsors_title"]
  sponsors: Sponsor[]
}) {
  if (!sponsors.length) return null
  const heading = asText(title)

  return (
    <div className="home-sponsors">
      {heading && <h2 className="h3 sponsors-title">{heading}</h2>}
      <div className="sponsors-row">
        {sponsors.map((sponsor, i) => (
          <HomeSponsor sponsor={sponsor} key={i} />
        ))}
      </div>
    </div>
  )
}

function HomeNews({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null

  return (
    <div className="home-news">
      <h2>Latest News</h2>
      <PostCards posts={posts} />
    </div>
  )
}

function FacebookFeed() {
  return (
    <div className="home-social">
      <iframe
        src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fsouthislandmtb%2F&tabs=timeline&width=450&height=500&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false&appId=291997394173672"
        width="450"
        height="500"
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen={true}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      ></iframe>
    </div>
  )
}

export default async function HomePage() {
  const ref = await getPreviewRef()
  const [home, posts, sponsors] = await Promise.all([
    getSingleton("home_page", ref),
    getLatestPosts(3, ref),
    getSingleton("sponsors", ref),
  ])

  return (
    <main className="home">
      <HomeHero home={home} />
      <SliceZone slices={home.data.body} components={components} />
      <HomeSponsors
        title={home.data.sponsors_title}
        sponsors={sponsors.data.sponsor}
      />
      <HomeNews posts={posts.map(toPostSummary)} />
      <FacebookFeed />
    </main>
  )
}
