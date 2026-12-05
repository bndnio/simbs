import { asText, isFilled } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import type { LegacySliceProps } from "../types"

type Props = LegacySliceProps<"image_with_caption">

function FramedImage({ slice, emphasized }: Props & { emphasized: boolean }) {
  const caption = asText(slice.primary.image_caption)

  return (
    <div className="post-image">
      <figcaption className={`block-img ${emphasized ? "emphasized" : ""}`}>
        <img
          src={imageUrl(slice.primary.image) ?? undefined}
          alt={slice.primary.image.alt ?? undefined}
        />
        {caption && <figcaption className="image-label">{caption}</figcaption>}
      </figcaption>
    </div>
  )
}

function FullWidthImage({ slice }: Props) {
  const caption = asText(slice.primary.image_caption)

  return (
    <div
      className="post-image full-width-image"
      style={{ backgroundImage: `url(${imageUrl(slice.primary.image)})` }}
    >
      <div className="wrapper">
        {caption && <span className="image-label">{caption}</span>}
      </div>
    </div>
  )
}

export default function ImageWithCaption(props: Props) {
  const { slice } = props
  if (!isFilled.image(slice.primary.image)) return null

  return (
    <section>
      {slice.slice_label === "image-full-width" ? (
        <FullWidthImage {...props} />
      ) : (
        <FramedImage
          {...props}
          emphasized={slice.slice_label === "emphasized"}
        />
      )}
    </section>
  )
}
