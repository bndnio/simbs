import type { MetadataRoute } from "next"
import { getAllPages, getAllPosts } from "@/lib/content"
import { legacyPages } from "@/lib/legacyPages"
import { SITE_URL } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([getAllPages(), getAllPosts()])
  const pageUids = new Set([
    ...legacyPages.map(({ uid }) => uid),
    ...pages.map(({ uid }) => uid),
  ])
  return [
    { url: SITE_URL },
    ...[...pageUids].map((uid) => ({ url: `${SITE_URL}/${uid}` })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/news/${post.uid}`,
      lastModified: post.last_publication_date,
    })),
  ]
}
