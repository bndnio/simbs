import { asText, isFilled } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import type { LegacySliceProps } from "../types"

export default function ImageWithCaption({
  slice,
}: LegacySliceProps<"image_with_caption">) {
  const { primary } = slice
  if (!isFilled.image(primary.image)) return null
  // The membership page's copy of this slice spells the field "iamge_caption"
  const caption = asText(
    "image_caption" in primary ? primary.image_caption : primary.iamge_caption
  )
  const { image } = primary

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
