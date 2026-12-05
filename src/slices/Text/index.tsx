import type { Content } from "@prismicio/client"
import type { SliceComponentProps } from "@prismicio/react"
import TextSection from "./TextSection"

export default function Text({
  slice,
}: SliceComponentProps<Content.TextSlice>) {
  const { anchor, title, text } = slice.primary
  return <TextSection anchor={anchor} title={title} text={text} />
}
