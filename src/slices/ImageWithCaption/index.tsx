import { asText, isFilled } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import type { LegacySliceProps } from "../types"

export default function ImageWithCaption({
  slice,
}: LegacySliceProps<"image_with_caption">) {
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
