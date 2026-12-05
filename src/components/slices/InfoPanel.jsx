import React from "react"
import RichText from "../RichText"

function InfoImage({ image }) {
  if (!image) return <div className="image-placeholder" />

  return <img src={image.url} alt={image.alt} />
}

function InfoSection({ section, opposite }) {
  if (!section) return null
  return (
    <div className={`info-section ${opposite ? "opposite" : ""}`}>
      <InfoImage image={section.info_image} />
      <div className="info-content">
        <RichText field={section.info_slogan.richText} />
        <RichText field={section.info_description.richText} />
      </div>
    </div>
  )
}

export default function InfoPanel({ slice }) {
  const infoSections = slice?.items || []
  if (!infoSections.length) return null

  return (
    <div className="info-panel-wrapper">
      <div className="info-panel container">
        <RichText field={slice.primary.info_title.richText} />
        {infoSections.map((section, i) => (
          <InfoSection section={section} opposite={i % 2} key={i} />
        ))}
      </div>
    </div>
  )
}
