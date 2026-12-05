import React from "react"
import { asText } from "@prismicio/client"

export default function CTA({ slice }) {
  if (!slice?.primary) return null

  const hasLink = slice.primary.cta_link?.url

  return (
    <div className="cta container">
      <a
        className={`cta-button btn btn-lg ${hasLink ? "" : "disabled"}`}
        target={slice.primary.cta_link?.target}
        rel="noopener"
        href={slice.primary.cta_link?.url}
      >
        {asText(slice.primary.cta_title.richText)}
      </a>
    </div>
  )
}
