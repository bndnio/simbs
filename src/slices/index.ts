import type { SliceZoneProps } from "@prismicio/react"
import CallToAction from "./CallToAction"
import CtaCards from "./CtaCards"
import ImageWithCaption from "./ImageWithCaption"
import InfoPanel from "./InfoPanel"
import Media from "./Media"
import PullQuote from "./PullQuote"
import Team from "./Team"
import Text from "./Text"

export const components: SliceZoneProps["components"] = {
  call_to_action: CallToAction,
  cta_cards: CtaCards,
  image_with_caption: ImageWithCaption,
  info_panel: InfoPanel,
  media: Media,
  pull_quote: PullQuote,
  team: Team,
  text: Text,
  text_with_embed: Text,
}
