import React from "react"
import { asText } from "@prismicio/client"

export default function MediaSlice({ slice }) {
  if (!slice?.primary) return null

  return (
    <div className="media container">
      {/* Optionally render media title */}
      {slice.primary.media_title && (
        <h3 className="media-title">
          {asText(slice.primary.media_title.richText)}
        </h3>
      )}
      <div
        className="media-embed-wrapper"
        dangerouslySetInnerHTML={{ __html: slice.primary.media_link?.html }}
      />
      {/* Optionally render media caption */}
      {slice.primary.media_caption &&
      asText(slice.primary.media_caption.richText) !== "" ? (
        <span className="media-caption">
          {asText(slice.primary.media_caption.richText)}
        </span>
      ) : null}
    </div>
  )
}
