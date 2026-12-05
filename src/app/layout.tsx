import type { ReactNode } from "react"
import type { Metadata } from "next"
import { GoogleAnalytics } from "@next/third-parties/google"
import { getPreviewRef, PrismicPreview } from "@prismicio/next"
import { repositoryName } from "@/prismicio"
import { getAnnouncementBanner, getSingleton } from "@/lib/content"
import { toAnnouncementBanner } from "@/lib/announcementBanner"
import { pageMetadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import SiteChrome from "@/components/layouts/SiteChrome"
import Footer from "@/components/layouts/Footer"
import "@/stylesheets/main.scss"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ path: "/" }),
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const ref = await getPreviewRef()
  const [navigation, banner, sponsors, acknowledgement] = await Promise.all([
    getSingleton("navigation", ref),
    getAnnouncementBanner(ref),
    getSingleton("sponsors", ref),
    getSingleton("territorial_acknowledgement", ref),
  ])

  return (
    <html lang="en">
      <body>
        <SiteChrome
          banner={toAnnouncementBanner(banner)}
          navItems={navigation.data.navto}
        />
        {children}
        <Footer
          sponsors={sponsors.data.sponsor}
          acknowledgement={acknowledgement.data.text}
        />
        <GoogleAnalytics gaId="G-78BK1EHYQY" />
      </body>
      <PrismicPreview
        repositoryName={repositoryName}
        updatePreviewURL="/preview"
      />
    </html>
  )
}
