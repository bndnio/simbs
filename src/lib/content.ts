import { cacheLife, cacheTag } from "next/cache"
import { notFound } from "next/navigation"
import { NotFoundError, type Content } from "@prismicio/client"
import { createClient } from "@/prismicio"

// Every query takes the preview ref (from getPreviewRef) as an argument, so
// draft content is cached separately from published content.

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

function cacheUntilNextPublish() {
  cacheLife("max")
  cacheTag("prismic")
}

function nullIfMissing(error: unknown): null {
  if (error instanceof NotFoundError) return null
  throw error
}

export async function getSingleton<Type extends SingletonType>(
  type: Type,
  ref?: string
) {
  "use cache"
  cacheUntilNextPublish()
  return createClient().getSingle<Content.AllDocumentTypes, Type>(type, {
    ref,
  })
}

export async function getAnnouncementBanner(ref?: string) {
  "use cache"
  cacheUntilNextPublish()
  return createClient()
    .getSingle("announcement_banner", { ref })
    .catch(nullIfMissing)
}

export async function getLatestPosts(limit: number, ref?: string) {
  "use cache"
  cacheUntilNextPublish()
  const { results } = await createClient().getByType("post", {
    ...postQuery,
    pageSize: limit,
    ref,
  })
  return results
}

export async function getAllPosts(ref?: string) {
  "use cache"
  cacheUntilNextPublish()
  return createClient().getAllByType("post", { ...postQuery, ref })
}

export async function getPost(uid: string, ref?: string) {
  "use cache"
  cacheUntilNextPublish()
  return createClient()
    .getByUID("post", uid, { fetchLinks: postQuery.fetchLinks, ref })
    .catch((error) => nullIfMissing(error) ?? notFound())
}

export async function getCategories(ref?: string) {
  "use cache"
  cacheUntilNextPublish()
  return createClient().getAllByType("blog_post_category", { ref })
}
