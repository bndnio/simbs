import Link from "next/link"
import type { RichTextField } from "@prismicio/client"
import {
  PrismicLink,
  PrismicRichText,
  type JSXMapSerializer,
} from "@prismicio/react"

const components: JSXMapSerializer = {
  // Keeps alt="" on images without alt text so screen readers skip them
  image: ({ node, key }) => {
    const img = (
      <img
        src={node.url}
        alt={node.alt ?? ""}
        data-copyright={node.copyright || undefined}
      />
    )
    return (
      <p className="block-img" key={key}>
        {node.linkTo ? (
          <PrismicLink field={node.linkTo} internalComponent={Link}>
            {img}
          </PrismicLink>
        ) : (
          img
        )}
      </p>
    )
  },
}

export default function RichText({ field }: { field: RichTextField }) {
  return (
    <PrismicRichText
      field={field}
      components={components}
      internalLinkComponent={Link}
    />
  )
}
