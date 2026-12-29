import Link from "next/link"
import type { AreaNews } from "@/lib/rideMap/types"

export default function NewsList({ news }: { news: AreaNews[] }) {
  if (!news.length) return null
  return (
    <section>
      <h3>From SIMBS news</h3>
      <ul className="ride-notes">
        {news.map(({ uid, title }) => (
          <li key={uid}>
            <Link href={`/news/${uid}`}>{title}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
