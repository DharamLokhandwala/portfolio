"use client"

import Link from "next/link"

/** Home link + logo from `public/favicon.svg` (CSS background — no text node). */
export default function MobileNavLogo() {
  return (
    <Link
      href="/"
      aria-label="Home"
      style={{
        display: "block",
        width: 32,
        height: 32,
        flexShrink: 0,
        backgroundImage: "url(/favicon.svg)",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    />
  )
}
