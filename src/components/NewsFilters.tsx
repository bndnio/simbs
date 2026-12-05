"use client"

import { Suspense } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { CategoryTag, PostSummary } from "@/lib/posts"
import PostCards from "./PostCards"

function useCategoryFilter() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const selected = searchParams.getAll("category")

  const select = (uid: string | null) => {
    const params = new URLSearchParams(searchParams)
    params.delete("category")
    if (uid) params.append("category", uid)
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  return { selected, select }
}

function CategoryButtons({
  categories,
  selected,
  onSelect,
}: {
  categories: CategoryTag[]
  selected: string[]
  onSelect?: (uid: string | null) => void
}) {
  if (!categories.length) return null

  const buttonClass = (isSelected: boolean) =>
    `btn btn-lg ${isSelected ? "btn-primary" : ""}`

  return (
    <div className="categories btn-group">
      <button
        className={buttonClass(selected.length === 0)}
        onClick={() => onSelect?.(null)}
      >
        All
      </button>
      {categories.map(({ uid, name }) => (
        <button
          className={buttonClass(selected.includes(uid))}
          onClick={() => onSelect?.(selected.includes(uid) ? null : uid)}
          key={uid}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

function LiveCategoryButtons({ categories }: { categories: CategoryTag[] }) {
  const { selected, select } = useCategoryFilter()
  return (
    <CategoryButtons
      categories={categories}
      selected={selected}
      onSelect={select}
    />
  )
}

function LiveFilteredPostCards({ posts }: { posts: PostSummary[] }) {
  const { selected } = useCategoryFilter()
  const filtered = selected.length
    ? posts.filter((post) =>
        post.categories.some(({ uid }) => selected.includes(uid))
      )
    : posts

  return <PostCards posts={filtered} selectedCategories={selected} />
}

// The static HTML shows every post; the URL's ?category= filter applies once
// the page loads in the browser
export function CategoryFilter({ categories }: { categories: CategoryTag[] }) {
  return (
    <Suspense
      fallback={<CategoryButtons categories={categories} selected={[]} />}
    >
      <LiveCategoryButtons categories={categories} />
    </Suspense>
  )
}

export function FilteredPostCards({ posts }: { posts: PostSummary[] }) {
  return (
    <Suspense fallback={<PostCards posts={posts} />}>
      <LiveFilteredPostCards posts={posts} />
    </Suspense>
  )
}
