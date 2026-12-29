import { asText, isFilled, type Content } from "@prismicio/client"
import { imageUrl } from "./images"
import { truncateText } from "./text"

export type CategoryTag = { uid: string; name: string }

export type PostSummary = {
  id: string
  url: string
  title: string
  date: string
  author: string | null
  cardImage: string | null
  categories: CategoryTag[]
  excerpt: string | null
}

type AuthorData = Partial<Content.AuthorDocumentData>
type CategoryData = Partial<Content.BlogPostCategoryDocumentData>

const dateFormat = new Intl.DateTimeFormat("en-CA", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  // Prismic dates are calendar dates, so don't shift them into a local timezone
  timeZone: "UTC",
})

export function postTitle(post: Content.PostDocument) {
  return asText(post.data.title) || "Untitled"
}

export function postDate(post: Content.PostDocument) {
  return post.data.date ? dateFormat.format(new Date(post.data.date)) : ""
}

export function postAuthor(post: Content.PostDocument) {
  const { author } = post.data
  if (!isFilled.contentRelationship(author)) return null
  const { first_name, last_name } = (author.data ?? {}) as AuthorData
  return [first_name, last_name].filter(Boolean).join(" ") || null
}

export function postCategories(post: Content.PostDocument): CategoryTag[] {
  return post.data.categories.flatMap(({ category }) => {
    if (!isFilled.contentRelationship(category) || !category.uid) return []
    const { name } = (category.data ?? {}) as CategoryData
    return [{ uid: category.uid, name: name ?? "" }]
  })
}

export function toCategoryTag(
  category: Content.BlogPostCategoryDocument
): CategoryTag {
  return { uid: category.uid, name: category.data.name ?? "" }
}

function postExcerpt(post: Content.PostDocument) {
  for (const slice of post.data.body) {
    if (slice.slice_type === "text") {
      return truncateText(asText(slice.primary.text), 160)
    }
  }
  return null
}

export function toPostSummary(post: Content.PostDocument): PostSummary {
  return {
    id: post.id,
    url: post.url ?? `/news/${post.uid}`,
    title: postTitle(post),
    date: postDate(post),
    author: postAuthor(post),
    cardImage: imageUrl(post.data.banner, {
      ar: "16:9",
      fit: "crop",
      w: 800,
    }),
    categories: postCategories(post),
    excerpt: postExcerpt(post),
  }
}
