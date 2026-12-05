import Link from "next/link"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({ path: "/404", title: "404" })

export default function NotFound() {
  return (
    <main>
      <div className="not-found">
        <h1>404</h1>
        <h2>Document not found</h2>
        <p>
          <Link href="/">Return to homepage</Link>
        </p>
      </div>
    </main>
  )
}
