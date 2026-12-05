import type { Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"
import TextSection from "../Text/TextSection"

export default function TextWithEmbed({
  slice,
}: SliceComponentProps<Content.TextWithEmbedSlice>) {
  const { anchor, title, text, raw_embed } = slice.primary
  return (
    <TextSection
      anchor={anchor}
      title={title}
      text={text}
      rawEmbed={raw_embed}
    />
  )
}
