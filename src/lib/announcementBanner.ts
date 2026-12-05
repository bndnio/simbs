import { asLinkAttrs, asText, type Content } from "@prismicio/client"

export type AnnouncementBanner = {
  version: string
  message: Content.AnnouncementBannerDocumentData["message"]
  href: string
  target?: string
}

// Returns the banner's content only when it should be shown
export function toAnnouncementBanner(
  banner: Content.AnnouncementBannerDocument | null
): AnnouncementBanner | null {
  if (!banner?.data.show_banner) return null
  const { href, target } = asLinkAttrs(banner.data.link)
  if (!href || !asText(banner.data.message).trim()) return null

  return {
    version: `${banner.id}:${banner.last_publication_date}`,
    message: banner.data.message,
    href,
    target,
  }
}
