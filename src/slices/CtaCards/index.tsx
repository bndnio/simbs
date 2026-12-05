import { asLinkAttrs, asText, type Content } from "@prismicio/client"
import { imageUrl } from "@/lib/images"
import RichText from "@/components/RichText"
import type { SliceComponentProps } from "@prismicio/react"

type Card = Content.CtaCardsSlice["items"][number]

function CtaCard({ card }: { card: Card }) {
  const background = imageUrl(card.cta_background)
  const backgroundStyle = background
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('${background}')`,
      }
    : {}
  const link = asLinkAttrs(card.cta_link)
  const description = asText(card.card_description)
  const callToAction = asText(card.cta_text)

  return (
    <a
      className="card-wrapper"
      target={link.target || ""}
      rel="noopener"
      href={card.cta_internal_link || link.href}
    >
      <div
        className={`card cta-card ${background ? "invert" : ""}`}
        style={backgroundStyle}
      >
        <div className="card-top">
          <h3>{asText(card.card_title)}</h3>
          {description && <span className="h5">{description}</span>}
        </div>
        {callToAction && <span className="btn">{callToAction}</span>}
      </div>
    </a>
  )
}

export default function CtaCards({
  slice,
}: SliceComponentProps<Content.CtaCardsSlice>) {
  if (!slice.items.length) return null

  return (
    <section>
      <div className="container">
        <RichText field={slice.primary.cta_cards_title} />
        <div className="cta-cards">
          {slice.items.map((card, i) => (
            <CtaCard card={card} key={i} />
          ))}
        </div>
        <RichText field={slice.primary.cta_explainer_text} />
      </div>
    </section>
  )
}
