"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

const subscribe = () => () => {}

// HTML pasted by an editor. Browsers run its scripts when it arrives with the
// page, but not when a link within the site adds it, so then they're re-created.
export default function Embed({
  html,
  className,
}: {
  html: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isHydrating = useSyncExternalStore(
    subscribe,
    () => false,
    () => true
  )
  const [cameWithPage] = useState(isHydrating)

  useEffect(() => {
    if (cameWithPage) return
    ref.current?.querySelectorAll("script").forEach((inert) => {
      const script = document.createElement("script")
      for (const { name, value } of inert.attributes) {
        script.setAttribute(name, value)
      }
      script.text = inert.text
      inert.replaceWith(script)
    })
  }, [cameWithPage, html])

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
