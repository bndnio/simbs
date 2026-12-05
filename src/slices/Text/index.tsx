import { asText } from "@prismicio/client"
import RichText from "@/components/RichText"
import type { LegacySliceProps } from "../types"

export default function Text({
  slice,
}: LegacySliceProps<"text" | "text_with_embed">) {
  const { primary } = slice

  return (
    <section>
      <div id={primary.anchor ?? undefined} className="text container">
        <header>
          <RichText field={primary.title} />
        </header>
        {"raw_embed" in primary && (
          <div
            dangerouslySetInnerHTML={{ __html: asText(primary.raw_embed) }}
          />
        )}
        <RichText field={primary.text} />
      </div>
    </section>
  )
}
