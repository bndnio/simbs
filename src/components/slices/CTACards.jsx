import React from "react"
import { asText } from "@prismicio/client"
import RichText from "../RichText"

function CTACard({ card }) {
  if (!card) return null

  const ctaBGOpacity = 0.3
  const ctaBG = card.cta_background?.url
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, ${ctaBGOpacity}), rgba(0, 0, 0, ${ctaBGOpacity})), url('${card.cta_background.url}')`,
      }
    : {}

  const url = card.cta_internal_link || card.cta_link?.url

  return (
    <a
      className="card-wrapper"
      target={card.cta_link?.target || ""}
      rel="noopener"
      href={url}
    >
      <div
        className={`card cta-card ${card.cta_background?.url ? "invert" : ""}`}
        style={ctaBG}
      >
        <div className="card-top">
          <h3>{asText(card.card_title.richText)}</h3>
          {card.card_description &&
            asText(card.card_description.richText) && (
              <span className="h5">
                {asText(card.card_description.richText)}
              </span>
            )}
        </div>
        {card.cta_text && asText(card.cta_text.richText) && (
          <span className="btn">{asText(card.cta_text.richText)}</span>
        )}
      </div>
    </a>
  )
}

export default function CTACards({ slice }) {
  if (!slice.primary || !slice.items.length) return null

  return (
    <div className="container">
      <RichText field={slice.primary.cta_cards_title.richText} />
      <div className="cta-cards">
        {slice.items.map((ctaCard, i) => (
          <CTACard card={ctaCard} key={i} />
        ))}
      </div>
      <RichText field={slice.primary.cta_explainer_text.richText} />
    </div>
  )
}
