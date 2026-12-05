import React from "react"
import { PrismicLink, PrismicRichText } from "@prismicio/react"
import linkResolver from "../utils/linkResolver"

const components = {
  // Same as the @prismicio/react default, but keeps an empty alt attribute on
  // images without alt text (as prismic-reactjs did) so screen readers skip them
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
          <PrismicLink field={node.linkTo} linkResolver={linkResolver}>
            {img}
          </PrismicLink>
        ) : (
          img
        )}
      </p>
    )
  },
}

// Renders a Prismic Rich Text field with the site's link resolver
export default function RichText({ field }) {
  return (
    <PrismicRichText
      field={field}
      linkResolver={linkResolver}
      components={components}
    />
  )
}
