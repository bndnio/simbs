import { asText, type Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"
import Embed from "@/components/Embed"

export default function Media({
  slice,
}: SliceComponentProps<Content.MediaSlice>) {
  const caption = asText(slice.primary.media_caption)

  return (
    <section>
      <div className="media container">
        <h3 className="media-title">{asText(slice.primary.media_title)}</h3>
        <Embed
          className="media-embed-wrapper"
          html={slice.primary.media_link.html ?? ""}
        />
        {caption && <span className="media-caption">{caption}</span>}
      </div>
    </section>
  )
}
