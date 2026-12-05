import {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
} from "react"
import {
  ANNOUNCEMENT_BANNER_STORAGE_KEY,
  SITE_CHROME_BANNER_DISMISS_CLASS,
  getAnnouncementBannerVersion,
  isAnnouncementBannerEnabled,
} from "../utils/announcementBanner"

function wasDismissed(versionKey) {
  if (!versionKey) return true
  try {
    const chrome = document.querySelector(
      `.site-chrome[data-announcement-version="${versionKey}"]`
    )
    if (chrome?.classList.contains(SITE_CHROME_BANNER_DISMISS_CLASS)) {
      return true
    }
    return (
      sessionStorage.getItem(ANNOUNCEMENT_BANNER_STORAGE_KEY) === versionKey
    )
  } catch {
    return false
  }
}

function persistDismissed(versionKey) {
  try {
    sessionStorage.setItem(ANNOUNCEMENT_BANNER_STORAGE_KEY, versionKey)
  } catch {
    // sessionStorage unavailable
  }
}

function useBannerDismissal(versionKey) {
  const [dismissed, setDismissed] = useState(!versionKey)

  // Read after hydration so the first render matches the server HTML
  useLayoutEffect(() => {
    if (wasDismissed(versionKey)) setDismissed(true)
  }, [versionKey])

  const dismiss = useCallback(() => {
    persistDismissed(versionKey)
    setDismissed(true)
  }, [versionKey])

  return [dismissed, dismiss]
}

function useNavbarBannerOffset(bannerVisible, bannerRef) {
  const [navbarTop, setNavbarTop] = useState(undefined)

  useEffect(() => {
    if (!bannerVisible) {
      setNavbarTop(undefined)
      return
    }

    const updateOffset = () => {
      const banner = bannerRef.current
      if (!banner || banner.hidden || banner.offsetHeight <= 0) {
        setNavbarTop(undefined)
        return
      }
      setNavbarTop(Math.max(0, banner.offsetHeight - window.scrollY))
    }

    updateOffset()
    window.addEventListener("scroll", updateOffset, { passive: true })
    window.addEventListener("resize", updateOffset, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateOffset)
      window.removeEventListener("resize", updateOffset)
    }
  }, [bannerVisible, bannerRef])

  return navbarTop
}

export function useSiteChrome(banner) {
  const bannerEnabled = isAnnouncementBannerEnabled(banner)
  const versionKey = getAnnouncementBannerVersion(banner)
  const bannerRef = useRef(null)

  const [dismissed, dismissBanner] = useBannerDismissal(versionKey)

  const bannerVisible = bannerEnabled && !dismissed
  const navbarTop = useNavbarBannerOffset(bannerVisible, bannerRef)

  return {
    bannerEnabled,
    versionKey,
    dismissed,
    dismissBanner,
    bannerRef,
    bannerVisible,
    navbarTop,
  }
}
