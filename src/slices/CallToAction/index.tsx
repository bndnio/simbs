import { asLinkAttrs, asText, type Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"

export default function CallToAction({
  slice,
}: SliceComponentProps<Content.CallToActionSlice>) {
  const { href, target } = asLinkAttrs(slice.primary.cta_link)

  return (
    <section>
      <div className="cta container">
        <a
          className={`cta-button btn btn-lg ${href ? "" : "disabled"}`}
          target={target}
          rel="noopener"
          href={href}
        >
          {asText(slice.primary.cta_title)}
        </a>
      </div>
    </section>
  )
}
