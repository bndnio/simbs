import { asText, type Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"

export default function PullQuote({
  slice,
}: SliceComponentProps<Content.PullQuoteSlice>) {
  return (
    <section>
      <div className="container pull-quote">
        <blockquote>{asText(slice.primary.quote)}</blockquote>
      </div>
    </section>
  )
}
