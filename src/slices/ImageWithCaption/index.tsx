import { asText, isFilled, type Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"
import { imageUrl } from "@/lib/images"

export default function ImageWithCaption({
  slice,
}: SliceComponentProps<Content.ImageWithCaptionSlice>) {
  const { image, image_caption } = slice.primary
  if (!isFilled.image(image)) return null
  const caption = asText(image_caption)

  return (
    <section>
      <div className="post-image">
        <figcaption className="block-img">
          <img
            src={imageUrl(image) ?? undefined}
            alt={image.alt ?? undefined}
          />
          {caption && (
            <figcaption className="image-label">{caption}</figcaption>
          )}
        </figcaption>
      </div>
    </section>
  )
}
