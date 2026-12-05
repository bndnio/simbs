import React from "react"
import { asText } from "@prismicio/client"
import RichText from "../RichText"

export default function Text({ slice }) {
  if (!slice.primary) return null

  return (
    <div id={slice.primary.anchor} className="text container">
      {/* Render text section title if present */}
      {slice.primary.title && (
        <header>
          <RichText field={slice.primary.title.richText} />
        </header>
      )}
      {/* Render embedded code if present */}
      {slice.primary.raw_embed && (
        <div
          dangerouslySetInnerHTML={{
            __html: asText(slice.primary.raw_embed.richText),
          }}
        />
      )}
      {/* Render text body */}
      <RichText field={slice.primary.text.richText} />
    </div>
  )
}
