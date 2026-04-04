"use client"

import Link from "next/link"

const SIZE = 36

/** Home link + logo from `public/favicon.svg` — `<img>` keeps SVG sharp on mobile (vs CSS background). */
export default function MobileNavLogo() {
  return (
    <Link
      href="/"
      aria-label="Home"
      style={{
        display: "block",
        flexShrink: 0,
        lineHeight: 0,
        isolation: "isolate",
        transform: "translateZ(0)",
      }}
    >
      <img
        src="/favicon.svg"
        alt=""
        width={SIZE}
        height={SIZE}
        decoding="async"
        fetchPriority="high"
        style={{ display: "block", width: SIZE, height: SIZE }}
      />
    </Link>
  )
}
