"use client"
import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTheme } from "@/context/ThemeContext"

gsap.registerPlugin(ScrollTrigger)

const HEADING_LINES = ["mind dictates", "hand, hand", "dictates mind"]

const QUICK_LINKS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dharamlokhandwala/" },
  { label: "Email", href: "mailto:dharam@duck.com" },
  { label: "Playground", href: "/play" },
  { label: "0->1 platform", href: "/floop" },
  { label: "AI automation", href: "/salesforce-automation" },
  { label: "Voice AI", href: "/voiceai" },
]

export default function MobileInfo() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRefs = useRef<(HTMLSpanElement | null)[]>([])
  const contentRef = useRef<HTMLDivElement>(null)

  // Match desktop: stay light on Work; switch to dark once Info enters from below and its top
  // crosses the line 30% up from the bottom of the viewport (70% from top).
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const updateThemeFromInfoPosition = () => {
      const vh = window.innerHeight
      const crossLineFromTop = vh * (1 - 0.3) // 30% from bottom
      const { top: t, bottom: b } = el.getBoundingClientRect()

      const shouldBeDark = b > 0 && t <= crossLineFromTop
      const shouldBeLight = t > crossLineFromTop || b <= 0

      if (shouldBeDark) setTheme("dark")
      else if (shouldBeLight) setTheme("light")
    }

    updateThemeFromInfoPosition()
    window.addEventListener("scroll", updateThemeFromInfoPosition, { passive: true })
    window.addEventListener("resize", updateThemeFromInfoPosition)
    const vv = window.visualViewport
    if (vv) {
      vv.addEventListener("scroll", updateThemeFromInfoPosition)
      vv.addEventListener("resize", updateThemeFromInfoPosition)
    }
    return () => {
      window.removeEventListener("scroll", updateThemeFromInfoPosition)
      window.removeEventListener("resize", updateThemeFromInfoPosition)
      if (vv) {
        vv.removeEventListener("scroll", updateThemeFromInfoPosition)
        vv.removeEventListener("resize", updateThemeFromInfoPosition)
      }
    }
  }, [setTheme])

  // Scroll-triggered entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered heading lines slide in from left
      headingRefs.current.forEach((line, i) => {
        if (!line) return
        gsap.fromTo(
          line,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.12,
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        )
      })

      // Bio content fades up
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const BG_TRANSITION = "background 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
  const COLOR_TRANSITION = "color 0.8s cubic-bezier(0.16, 1, 0.3, 1)"

  return (
    <div
      ref={sectionRef}
      id="mobile-info-section"
      style={{
        background: isDark ? "#202020" : "var(--light-bg)",
        minHeight: "100svh",
        padding: "72px 24px 96px",
        display: "flex",
        flexDirection: "column",
        gap: 100,
        boxSizing: "border-box",
        transition: BG_TRANSITION,
        scrollMarginTop: 56,
      }}
    >
      {/* Heading */}
      <div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.92,
            letterSpacing: "-3px",
          }}
        >
          {HEADING_LINES.map((line, i) => (
            <span
              key={i}
              ref={(el) => {
                headingRefs.current[i] = el
              }}
              style={{
                fontFamily: "Sentient",
                fontWeight: 400,
                fontSize: "clamp(56px, 11vw, 72px)",
                color: isDark ? "#f4f4f4" : "var(--lm-heading)",
                display: "block",
                transition: COLOR_TRANSITION,
              }}
            >
              {line}
            </span>
          ))}
        </div>
        <p
          style={{
            fontFamily: "General Sans",
            fontWeight: 500,
            fontSize: 18,
            lineHeight: 1.5,
            color: isDark ? "#666" : "var(--lm-heading2)",
            margin: "28px 0 0",
            letterSpacing: 0,
            transition: COLOR_TRANSITION,
          }}
        >
          Hand-mind combination paired with self-reflection enhances craft
        </p>
      </div>

      {/* Bio content */}
      <div
        ref={contentRef}
        style={{ display: "flex", flexDirection: "column", gap: 48 }}
      >
        {/* Headshot + intro (stacked) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: "50%",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/headshot.webp"
              alt="Dharam's Headshot"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 500,
              fontSize: 24,
              lineHeight: 1.4,
              color: isDark ? "#d9d9d9" : "var(--lm-casestudy-body)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Dharam is the kind of designer who ends up rewriting the copy,
            redoing the research, and pushing the last commit.
          </p>
        </div>

        {/* Bio paragraphs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 18,
              lineHeight: 1.55,
              color: isDark ? "#fff" : "var(--lm-casestudy-body)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Currently works for IU Innovates (IU&apos;s YC) as a Product
            Designer and a design mentor.
          </p>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 18,
              lineHeight: 1.55,
              color: isDark ? "#888" : "var(--lm-casestudy-body-light)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Previously a Founding Designer at an XR startup, wearing multiple
            hats and collaborating with CEO and cross-functional team.
          </p>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 18,
              lineHeight: 1.55,
              color: isDark ? "#888" : "var(--lm-casestudy-body-light)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Also worked for the design team of Indiana University. Redesigned 4
            local campus websites and impacted information navigation for over
            10,000+ students.
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
            margin: "12px 0",
            transition: "background 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />

        {/* Tools note + quick links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 500,
              fontSize: 14,
              lineHeight: 1.5,
              color: isDark ? "#555" : "var(--lm-caption-heading)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Portfolio designed in Figma, Implemented in Cursor + Antigravity,
            Iterated with floop.
          </p>

          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 500,
              fontSize: 12,
              color: isDark ? "#555" : "var(--lm-caption-heading)",
              margin: 0,
              transition: COLOR_TRANSITION,
            }}
          >
            Quick links:
          </p>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {QUICK_LINKS.map(({ label, href }) => {
              const isInternal = href.startsWith("/")
              const isMailto = href.startsWith("mailto:")
              const linkStyle = {
                fontFamily: "General Sans",
                fontWeight: 400,
                fontSize: 15,
                color: isDark ? "#888" : "var(--lm-navbar-content)",
                textDecoration: "none",
                transition: COLOR_TRANSITION,
              } as const

              if (isInternal) {
                return (
                  <li key={href}>
                    <Link href={href} style={linkStyle}>
                      {label}
                    </Link>
                  </li>
                )
              }
              return (
                <li key={href}>
                  <a
                    href={href}
                    {...(isMailto ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    style={linkStyle}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
