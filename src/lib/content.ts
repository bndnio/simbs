import { NotFoundError, type Content } from "@prismicio/client"
import { createClient } from "@/prismicio"

type SingletonType = Exclude<
  Content.AllDocumentTypes,
  | Content.PostDocument
  | Content.BlogPostCategoryDocument
  | Content.AuthorDocument
>["type"]

const postQuery = {
  orderings: [
    { field: "my.post.date", direction: "desc" as const },
    { field: "document.first_publication_date", direction: "desc" as const },
  ],
  fetchLinks: [
    "author.first_name",
    "author.last_name",
    "blog_post_category.name",
  ],
}

function nullIfMissing(error: unknown): null {
  if (error instanceof NotFoundError) return null
  throw error
}

export function getSingleton<Type extends SingletonType>(type: Type) {
  return createClient().getSingle<Content.AllDocumentTypes, Type>(type)
}

export function getAnnouncementBanner() {
  return createClient().getSingle("announcement_banner").catch(nullIfMissing)
}

export async function getLatestPosts(limit: number) {
  const { results } = await createClient().getByType("post", {
    ...postQuery,
    pageSize: limit,
  })
  return results
}

export function getAllPosts() {
  return createClient().getAllByType("post", postQuery)
}

export function getPost(uid: string) {
  return createClient()
    .getByUID("post", uid, { fetchLinks: postQuery.fetchLinks })
    .catch(nullIfMissing)
}

export function getCategories() {
  return createClient().getAllByType("blog_post_category")
}
