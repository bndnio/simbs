"use client"

import {
  useCallback,
  useRef,
  useSyncExternalStore,
  type RefObject,
} from "react"

const DISMISSED_BANNER_KEY = "announcement-banner-dismissed"
const dismissalListeners = new Set<() => void>()
let dismissedWithoutStorage: string | null = null

function readDismissedVersion() {
  try {
    return sessionStorage.getItem(DISMISSED_BANNER_KEY)
  } catch {
    return dismissedWithoutStorage
  }
}

function saveDismissedVersion(version: string) {
  try {
    sessionStorage.setItem(DISMISSED_BANNER_KEY, version)
  } catch {
    dismissedWithoutStorage = version
  }
  dismissalListeners.forEach((notify) => notify())
}

function subscribeToDismissals(notify: () => void) {
  dismissalListeners.add(notify)
  return () => dismissalListeners.delete(notify)
}

function subscribeToViewport(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true })
  window.addEventListener("resize", notify, { passive: true })
  return () => {
    window.removeEventListener("scroll", notify)
    window.removeEventListener("resize", notify)
  }
}

const renderedOnServer = () => undefined

function useBannerDismissal(version: string | undefined) {
  // Nothing is dismissed on the server, so hydration matches the server HTML
  const dismissedVersion = useSyncExternalStore(
    subscribeToDismissals,
    readDismissedVersion,
    renderedOnServer
  )
  const dismissed = !version || dismissedVersion === version

  const dismiss = useCallback(() => {
    if (version) saveDismissedVersion(version)
  }, [version])

  return [dismissed, dismiss] as const
}

// While the banner scrolls out of view, the fixed navbar follows its bottom edge
function useNavbarBannerOffset(
  bannerVisible: boolean,
  bannerRef: RefObject<HTMLDivElement | null>
) {
  const readOffset = useCallback(() => {
    const banner = bannerRef.current
    if (!bannerVisible || !banner || banner.hidden) return undefined
    if (banner.offsetHeight <= 0) return undefined
    return Math.max(0, banner.offsetHeight - window.scrollY)
  }, [bannerVisible, bannerRef])

  return useSyncExternalStore(subscribeToViewport, readOffset, renderedOnServer)
}

export function useSiteChrome(bannerVersion: string | undefined) {
  const bannerRef = useRef<HTMLDivElement>(null)
  const [dismissed, dismissBanner] = useBannerDismissal(bannerVersion)
  const bannerVisible = Boolean(bannerVersion) && !dismissed
  const navbarTop = useNavbarBannerOffset(bannerVisible, bannerRef)

  return { dismissed, dismissBanner, bannerRef, bannerVisible, navbarTop }
}
