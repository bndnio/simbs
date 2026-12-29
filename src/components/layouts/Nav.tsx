"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Content } from "@prismicio/client"
import { DONATE_URL } from "@/lib/site"
import SimbsLandscapeLogo from "@/images/simbs-logo-landscape.svg"

type NavItem = Content.NavigationDocumentData["navto"][number]

function useScrolledPastTop() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame: number | undefined
    const checkScroll = () => setScrolled(window.scrollY >= 10)
    const onScroll = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(checkScroll)
    }

    checkScroll()
    document.addEventListener("scroll", onScroll, { passive: true })
    return () => document.removeEventListener("scroll", onScroll)
  }, [])

  return scrolled
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}

// Sections stay highlighted on their subpages, e.g. News on a post
function isInSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavLink({
  item,
  className = "",
  selectedClassName,
}: {
  item: NavItem
  className?: string
  selectedClassName: string
}) {
  const pathname = usePathname()
  const href = item.page ?? "/"

  if (isExternal(href)) {
    return (
      <a className={className || undefined} href={href}>
        {item.page_name}
      </a>
    )
  }

  const selected = isInSection(pathname, href)
  return (
    <Link
      className={(selected ? selectedClassName : className) || undefined}
      href={href}
    >
      {item.page_name}
    </Link>
  )
}

function HomeLogoLink() {
  return (
    <Link href="/">
      <SimbsLandscapeLogo className="logo" />
    </Link>
  )
}

export default function Nav({
  navItems,
  navbarTop,
}: {
  navItems: NavItem[]
  navbarTop?: number
}) {
  const pathname = usePathname()
  const scrolled = useScrolledPastTop()
  // The mobile menu closes when a link navigates to another page
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const menuOpen = menuOpenOn === pathname

  const clearNav = pathname === "/" && !scrolled
  const style = navbarTop != null ? { top: `${navbarTop}px` } : undefined

  return (
    <header>
      <div className="navbar-placeholder" />
      <nav className={`navbar ${clearNav ? "clear-nav" : ""}`} style={style}>
        {/* Left nav */}
        <div className="navbar-section hide-md">
          <HomeLogoLink />
        </div>
        <div className="navbar-section off-canvas show-md">
          <button
            type="button"
            className="off-canvas-toggle btn btn-clr"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpenOn(pathname)}
          >
            <i className="icon icon-menu"></i>
          </button>
          <div className={`off-canvas-sidebar ${menuOpen ? "active" : ""}`}>
            <ul className="nav">
              <li className="nav-item">
                <HomeLogoLink />
              </li>
              {navItems.map((item, i) => (
                <li className="nav-item" key={i}>
                  <NavLink item={item} selectedClassName="nav-item selected" />
                </li>
              ))}
            </ul>
          </div>
          <div
            className="off-canvas-overlay"
            onClick={() => setMenuOpenOn(null)}
          ></div>
        </div>

        {/* Center nav */}
        <div className="navbar-center show-md">
          <HomeLogoLink />
        </div>
        <div className="navbar-center hide-md">
          {navItems.map((item, i) => (
            <NavLink
              item={item}
              className="nav-item btn btn-link"
              selectedClassName="nav-item btn btn-link selected"
              key={i}
            />
          ))}
        </div>

        {/* Right nav */}
        <div className="navbar-section">
          <a className="btn btn-clr" href={DONATE_URL} target="_blank">
            Donate
          </a>
        </div>
      </nav>
    </header>
  )
}
