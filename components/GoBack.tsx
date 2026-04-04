"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useIsMobile } from "@/hooks/useIsMobile"

const COLOR = "#7a7a7a"

/**
 * Fixed top-right "GO BACK" on non-home routes (not on `/construction`, which uses an in-page link).
 * Positioned to align with {@link Navbar} (top offset).
 * Hidden on mobile — each mobile page renders its own back button.
 */
export default function GoBack() {
  const pathname = usePathname()
  const isMobile = useIsMobile()
  if (pathname === "/" || pathname === "/construction" || isMobile) return null

  return (
    <Link
      href="/"
      className="go-back-link"
      style={{
        position: "fixed",
        top: 13,
        right: 36,
        zIndex: 100,
        fontFamily: "Clash Grotesk, sans-serif",
        fontWeight: 500,
        fontSize: 20,
        color: COLOR,
        letterSpacing: "-0.6px",
        lineHeight: 0.9,
        textDecoration: "none",
        whiteSpace: "nowrap",
      }}
    >
      GO BACK
    </Link>
  )
}
