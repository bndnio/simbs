import { asText } from "@prismicio/client"
import { getAllPosts, getCategories, getSingleton } from "@/lib/content"
import { imageUrl } from "@/lib/images"
import { pageMetadata } from "@/lib/metadata"
import { toCategoryTag, toPostSummary } from "@/lib/posts"
import Banner from "@/components/Banner"
import { CategoryFilter, FilteredPostCards } from "@/components/NewsFilters"

export const metadata = pageMetadata({ path: "/news", title: "News" })

export default async function NewsPage() {
  const [{ data }, posts, categories] = await Promise.all([
    getSingleton("blog_home"),
    getAllPosts(),
    getCategories(),
  ])

  return (
    <main>
      <div className="news-header">
        <Banner
          url={imageUrl(data.image)}
          title={asText(data.title)}
          subtitle={asText(data.subtitle)}
        />
        <div className="container">
          <CategoryFilter categories={categories.map(toCategoryTag)} />
        </div>
      </div>
      <FilteredPostCards posts={posts.map(toPostSummary)} />
    </main>
  )
}
