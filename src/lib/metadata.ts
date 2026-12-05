import type { Metadata } from "next"
import {
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_IMAGE,
  SITE_KEYWORDS,
  SITE_TITLE,
} from "./site"
import { truncateText } from "./text"

type PageDetails = {
  path: string
  title?: string
  description?: string | null
  keywords?: string | null
  author?: string | null
  image?: string | null
}

export function pageMetadata({
  path,
  title,
  description,
  keywords,
  author,
  image,
}: PageDetails): Metadata {
  const fullTitle = title ? `${SITE_TITLE} - ${title}` : SITE_TITLE
  const summary = truncateText(description || SITE_DESCRIPTION, 160)

  return {
    title: { absolute: fullTitle },
    description: summary,
    keywords: keywords || SITE_KEYWORDS,
    authors: [{ name: author || SITE_AUTHOR }],
    openGraph: {
      title: fullTitle,
      description: summary,
      url: path,
      images: image || SITE_IMAGE,
    },
  }
}
