import type { CategoryTag } from "@/lib/posts"

export function CategoryLabels({
  categories,
  selected = [],
}: {
  categories: CategoryTag[]
  selected?: string[]
}) {
  if (!categories.length) return null

  return (
    <div className="categories">
      {categories.map(({ uid, name }) => (
        <span
          className={`label ${selected.includes(uid) ? "label-secondary" : ""}`}
          key={uid}
        >
          {name}
        </span>
      ))}
    </div>
  )
}
