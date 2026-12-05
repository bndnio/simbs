import React from "react"
import { asText } from "@prismicio/client"

export default function PullQuote({ slice }) {
  if (!slice?.primary) return null

  return (
    <div className="container pull-quote">
      <blockquote>{asText(slice.primary.quote.richText)}</blockquote>
    </div>
  )
}
