import { isFilled, type Content } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import RichText from "@/components/RichText"
import type { SliceComponentProps } from "@prismicio/react"

type Section = Content.InfoPanelSlice["items"][number]

function InfoSection({
  section,
  opposite,
}: {
  section: Section
  opposite: boolean
}) {
  const image = section.info_image

  return (
    <div className={`info-section ${opposite ? "opposite" : ""}`}>
      {isFilled.image(image) ? (
        <img src={imageUrl(image) ?? undefined} alt={image.alt ?? undefined} />
      ) : (
        <div className="image-placeholder" />
      )}
      <div className="info-content">
        <RichText field={section.info_slogan} />
        <RichText field={section.info_description} />
      </div>
    </div>
  )
}

export default function InfoPanel({
  slice,
}: SliceComponentProps<Content.InfoPanelSlice>) {
  if (!slice.items.length) return null

  return (
    <section>
      <div className="info-panel-wrapper">
        <div className="info-panel container">
          <RichText field={slice.primary.info_title} />
          {slice.items.map((section, i) => (
            <InfoSection section={section} opposite={i % 2 === 1} key={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
