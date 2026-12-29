import {
  asText,
  type KeyTextField,
  type RichTextField,
} from "@prismicio/client"
import Embed from "@/components/Embed"
import RichText from "@/components/RichText"

export default function TextSection({
  anchor,
  title,
  text,
  rawEmbed,
}: {
  anchor: KeyTextField
  title: RichTextField
  text: RichTextField
  rawEmbed?: RichTextField
}) {
  return (
    <section>
      <div id={anchor ?? undefined} className="text container">
        <header>
          <RichText field={title} />
        </header>
        {rawEmbed && <Embed html={asText(rawEmbed)} />}
        <RichText field={text} />
      </div>
    </section>
  )
}
