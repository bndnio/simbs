import { asText, type Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"
import { getAllPosts, getCategories, getLatestPosts } from "@/lib/content"
import { toCategoryTag, toPostSummary } from "@/lib/posts"
import PostCards from "@/components/PostCards"
import { CategoryFilter, FilteredPostCards } from "@/components/NewsFilters"

export default async function PostList({
  slice,
}: SliceComponentProps<Content.PostListSlice>) {
  const { heading, limit, show_category_filter } = slice.primary
  const posts = (limit ? await getLatestPosts(limit) : await getAllPosts()).map(
    toPostSummary
  )
  const title = asText(heading)

  return (
    <section className="post-list">
      {title && <h2>{title}</h2>}
      {show_category_filter ? (
        <>
          <div className="container">
            <CategoryFilter
              categories={(await getCategories()).map(toCategoryTag)}
            />
          </div>
          <FilteredPostCards posts={posts} />
        </>
      ) : (
        <PostCards posts={posts} />
      )}
    </section>
  )
}
