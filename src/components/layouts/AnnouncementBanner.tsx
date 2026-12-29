import type { Ref } from "react"
import type { AnnouncementBanner as Banner } from "@/lib/announcementBanner"
import RichText from "../RichText"

export default function AnnouncementBanner({
  ref,
  banner,
  dismissed,
  onDismiss,
}: {
  ref: Ref<HTMLDivElement>
  banner: Banner
  dismissed: boolean
  onDismiss: () => void
}) {
  if (dismissed) {
    return (
      <div
        ref={ref}
        id="announcement-banner"
        className="announcement-banner"
        data-version={banner.version}
        hidden
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      ref={ref}
      id="announcement-banner"
      className="announcement-banner"
      data-version={banner.version}
    >
      <a
        className="announcement-banner-link"
        href={banner.href}
        target={banner.target}
        rel="noopener noreferrer"
      >
        <span className="announcement-banner-message">
          <RichText field={banner.message} />
        </span>
      </a>
      <button
        type="button"
        className="announcement-banner-dismiss"
        aria-label="Dismiss announcement"
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          onDismiss()
        }}
      >
        <i className="icon icon-cross" aria-hidden="true" />
      </button>
    </div>
  )
}
