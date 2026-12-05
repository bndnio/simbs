import { asText } from "@prismicio/client"
import type { LegacySliceProps } from "../types"

export default function PullQuote({ slice }: LegacySliceProps<"pull_quote">) {
  return (
    <section>
      <div className="container pull-quote">
        <blockquote>{asText(slice.primary.quote)}</blockquote>
      </div>
    </section>
  )
}
