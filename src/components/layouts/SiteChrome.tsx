"use client"

import type { CSSProperties } from "react"
import type { Content } from "@prismicio/client"
import type { AnnouncementBanner as Banner } from "@/lib/announcementBanner"
import { useSiteChrome } from "@/hooks/useSiteChrome"
import AnnouncementBanner from "./AnnouncementBanner"
import Nav from "./Nav"

export default function SiteChrome({
  banner,
  navItems,
}: {
  banner: Banner | null
  navItems: Content.NavigationDocumentData["navto"]
}) {
  const { dismissed, dismissBanner, bannerRef, bannerVisible, navbarTop } =
    useSiteChrome(banner?.version)

  const className = [
    "site-chrome",
    banner && "site-chrome--banner-active",
    banner && dismissed && "site-chrome--banner-dismissed",
  ]
    .filter(Boolean)
    .join(" ")

  const style =
    bannerVisible && navbarTop != null
      ? ({ "--navbar-offset-top": `${navbarTop}px` } as CSSProperties)
      : undefined

  return (
    <div
      className={className}
      style={style}
      data-announcement-version={banner?.version}
    >
      {banner && (
        <AnnouncementBanner
          ref={bannerRef}
          banner={banner}
          dismissed={dismissed}
          onDismiss={dismissBanner}
        />
      )}
      <Nav navItems={navItems} navbarTop={navbarTop} />
    </div>
  )
}
