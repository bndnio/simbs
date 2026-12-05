import { asLinkAttrs, asText } from "@prismicio/client"
import type { LegacySliceProps } from "../types"

export default function CallToAction({
  slice,
}: LegacySliceProps<"call_to_action">) {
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
