import Link from "next/link"
import type { PostSummary } from "@/lib/posts"
import { CategoryLabels } from "./Categories"

function PostCard({
  post,
  selectedCategories,
}: {
  post: PostSummary
  selectedCategories?: string[]
}) {
  return (
    <div className="column col-4 col-lg-6 col-sm-12">
      <div className="card post-card">
        <Link href={post.url}>
          {post.cardImage && (
            <div className="card-image">
              <img src={post.cardImage} alt="" />
            </div>
          )}
          <div className="card-header">
            <h3 className="card-title h5">{post.title}</h3>
            <div className="card-subtitle text-gray">
              <strong>
                <time>{post.date}</time>
              </strong>
              {`${post.date && "  "}// `}
              {post.author ? `By ${post.author}` : "SIMBS"}
            </div>
            <CategoryLabels
              categories={post.categories}
              selected={selectedCategories}
            />
          </div>
          <div className="card-body">
            {post.excerpt && <p>{post.excerpt}</p>}
          </div>
        </Link>
      </div>
    </div>
  )
}

export default function PostCards({
  posts,
  selectedCategories,
}: {
  posts: PostSummary[]
  selectedCategories?: string[]
}) {
  if (!posts.length) return null

  return (
    <section className="columns container blog-posts">
      {posts.map((post) => (
        <PostCard
          post={post}
          selectedCategories={selectedCategories}
          key={post.id}
        />
      ))}
    </section>
  )
}
