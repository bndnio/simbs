import Link from "next/link"
import { notFound } from "next/navigation"
import { getPreviewRef } from "@prismicio/next"
import { SliceZone } from "@prismicio/react"
import { getAllPosts, getPost } from "@/lib/content"
import { imageUrl } from "@/lib/images"
import { pageMetadata } from "@/lib/metadata"
import { postAuthor, postCategories, postDate, postTitle } from "@/lib/posts"
import { components } from "@/slices"
import { CategoryLabels } from "@/components/Categories"

type Params = { params: Promise<{ uid: string }> }

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ uid: post.uid }))
}

export async function generateMetadata({ params }: Params) {
  const { uid } = await params
  const post = await getPost(uid, await getPreviewRef())
  if (!post) notFound()
  return pageMetadata({
    path: `/news/${uid}`,
    title: postTitle(post),
    description: post.data.seo_description,
    keywords: post.data.seo_keywords,
    author: postAuthor(post) ?? "SIMBS",
    image: imageUrl(post.data.banner),
  })
}

export default async function PostPage({ params }: Params) {
  const { uid } = await params
  const post = await getPost(uid, await getPreviewRef())
  if (!post) notFound()
  const date = postDate(post)
  const author = postAuthor(post)
  const banner = imageUrl(post.data.banner)

  return (
    <main>
      <div className="post">
        <div className="container">
          <header className="post-header">
            <div className="back">
              <Link href="/news">back to list</Link>
            </div>
            <h1>{postTitle(post)}</h1>
            <div className="post-meta">
              {date && (
                <span>
                  Published <time>{date}</time>
                </span>
              )}
              {author && (
                <strong>
                  {" // "}
                  <span>By {author}</span>
                </strong>
              )}
              <CategoryLabels categories={postCategories(post)} />
            </div>
          </header>
        </div>
        {banner && (
          <img
            className="post-banner"
            src={banner}
            alt={post.data.banner.alt ?? ""}
          />
        )}
        <div className="container">
          <SliceZone slices={post.data.body} components={components} />
        </div>
      </div>
    </main>
  )
}
