import type { ReactNode } from "react"

export function BannerBackground({
  url,
  hero = false,
  children,
}: {
  url: string | null
  hero?: boolean
  children: ReactNode
}) {
  const opacity = hero ? 0.2 : 0.3
  const style = url
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, ${opacity}), rgba(0, 0, 0, ${opacity})), url('${url}')`,
      }
    : {}

  return (
    <div className={`banner ${hero ? "hero" : ""}`} style={style}>
      <div className="banner-wrapper">{children}</div>
    </div>
  )
}

export default function Banner({
  url,
  title,
  subtitle,
}: {
  url: string | null
  title: string
  subtitle: string
}) {
  return (
    <BannerBackground url={url}>
      <header className="banner-content">
        <div className="banner-content-unit">
          {title && <h1>{title}</h1>}
          {subtitle && <p className="h4">{subtitle}</p>}
        </div>
      </header>
    </BannerBackground>
  )
}
