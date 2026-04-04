"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "@/context/ThemeContext"
import MobileNavLogo from "@/components/mobile/MobileNavLogo"

const NAV_ITEMS = [
  { label: "work", sectionId: "mobile-work-section" as const },
  { label: "info", sectionId: "mobile-info-section" as const },
  { label: "play", href: "/play" as const },
] as const

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export default function MobileNavbar() {
  const pathname = usePathname()
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const COLOR_TRANSITION = "color 0.8s cubic-bezier(0.16,1,0.3,1)"
  const color = isDark ? "#aaa" : "#7a7a7a"

  const labelStyle = {
    fontFamily: "Clash Grotesk",
    fontWeight: 500,
    fontSize: 15,
    color,
    textDecoration: "none",
    letterSpacing: "-0.3px",
    transition: COLOR_TRANSITION,
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
  } as const

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        zIndex: 100,
        background: isDark ? "rgba(32,32,32,0.92)" : "rgba(249,249,249,0.92)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: isDark
          ? "1px solid rgba(255,255,255,0.07)"
          : "1px solid rgba(0,0,0,0.06)",
        transition:
          "background 0.8s cubic-bezier(0.16,1,0.3,1), border-color 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <MobileNavLogo />

      <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
        {NAV_ITEMS.map((item) => {
          if ("href" in item) {
            return (
              <Link key={item.label} href={item.href} style={labelStyle}>
                {item.label}
              </Link>
            )
          }
          return (
            <Link
              key={item.label}
              href={`/#${item.sectionId}`}
              scroll={false}
              style={labelStyle}
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault()
                  scrollToSection(item.sectionId)
                }
              }}
            >
              {item.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
