import { asText } from "@prismicio/client"
import type { LegacySliceProps } from "../types"

export default function Media({ slice }: LegacySliceProps<"media">) {
  const caption = asText(slice.primary.media_caption)

  return (
    <section>
      <div className="media container">
        <h3 className="media-title">{asText(slice.primary.media_title)}</h3>
        <div
          className="media-embed-wrapper"
          dangerouslySetInnerHTML={{
            __html: slice.primary.media_link.html ?? "",
          }}
        />
        {caption && <span className="media-caption">{caption}</span>}
      </div>
    </section>
  )
}
