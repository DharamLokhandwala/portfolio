"use client"

import { useRef, useLayoutEffect, useEffect } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { mainScrollTrigger } from "@/components/HorizontalScroll"
import { useTheme } from "@/context/ThemeContext"

gsap.registerPlugin(ScrollTrigger)

const COLOR_TRANSITION = "color 0.8s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.8s cubic-bezier(0.16, 1, 0.3, 1)"

const HEADING_LINES = ["mind dictates", "hand, hand", "dictates mind"]

const QUICK_LINKS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dharamlokhandwala/" },
  { label: "Email", href: "mailto:dharam@duck.com" },
  { label: "Playground", href: "/play" },
  { label: "0->1 platform", href: "/floop" },
  { label: "AI automation", href: "/salesforce-automation" },
  { label: "Voice AI", href: "/voiceai" },
]

const TIMELINE_ROWS = [
  { period: "Current", role: "IU Innovates", current: true },
  { period: "2024-25", role: "UITS, IU", current: false },
  { period: "2021-23", role: "XR Stealth Startup", current: false },
  // divider sits between index 2 and 3
  { period: "floop", role: "Co-founder & Partner", current: false },
  { period: "Saladspace", role: "Co-founder & Partner", current: false },
]

export default function Info() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  // Heading lines
  const headingRefs = useRef<(HTMLSpanElement | null)[]>([])
  const subheadRef = useRef<HTMLParagraphElement>(null)

  // Bio
  const bio1Ref = useRef<HTMLDivElement>(null)
  const bio2Ref = useRef<HTMLParagraphElement>(null)

  // Graphic
  const graphicRef = useRef<HTMLDivElement>(null)

  // Tools / stack line + quick links (right column)
  const toolsRef = useRef<HTMLParagraphElement>(null)
  const quickLinksRef = useRef<HTMLElement>(null)

  // Container (used as gsap.context scope)
  const containerRef = useRef<HTMLDivElement>(null)

  // ── Initial hidden states (before first paint) ─────────────────────────
  useLayoutEffect(() => {
    gsap.set(headingRefs.current, { x: -60, opacity: 0 })
    gsap.set(subheadRef.current, { opacity: 0 })
    gsap.set(graphicRef.current, { scale: 0.9, opacity: 0 })
    gsap.set(bio1Ref.current, { y: 30, opacity: 0 })
    gsap.set(bio2Ref.current, { y: 30, opacity: 0 })
    gsap.set(toolsRef.current, { x: 40, opacity: 0 })
    gsap.set(quickLinksRef.current, { x: 40, opacity: 0 })
  }, [])

  // ── Scroll-triggered animations ────────────────────────────────────────
  useEffect(() => {
    if (!mainScrollTrigger) return

    const ctx = gsap.context(() => {
      const trigger = {
        containerAnimation: mainScrollTrigger!,
        start: "left 85%",
        toggleActions: "play none none none",
      }

      // 1. Heading lines — staggered slide in from left
      const headingTl = gsap.timeline({ scrollTrigger: { trigger: headingRefs.current[0], ...trigger } })
      headingRefs.current.forEach((line, i) => {
        headingTl.fromTo(
          line,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
          i * 0.15
        )
      })

      // 2. Subheading — fades in after heading starts
      gsap.fromTo(
        subheadRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: headingRefs.current[0], ...trigger },
          delay: 0.5,
        }
      )

      // 3. Graphic fade in
      gsap.fromTo(
        graphicRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: graphicRef.current, ...trigger },
          delay: 0.3,
        }
      )

      // 4. Bio paragraphs — fade up
      gsap.fromTo(
        bio1Ref.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: bio1Ref.current, ...trigger },
        }
      )
      gsap.fromTo(
        bio2Ref.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.2,
          scrollTrigger: { trigger: bio2Ref.current, ...trigger },
        }
      )

      // 5. Tools line — slide in from right
      gsap.fromTo(
        toolsRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
          delay: 0.1,
          scrollTrigger: { trigger: toolsRef.current, ...trigger },
        }
      )

      // 6. Quick links — same motion, slightly later
      gsap.fromTo(
        quickLinksRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          delay: 0.22,
          scrollTrigger: { trigger: toolsRef.current, ...trigger },
        }
      )

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        width: "fit-content",
        minWidth: "100vw",
        height: "100vh",
        background: "transparent",
        position: "relative",
        flexShrink: 0,
        display: "flex",
        alignItems: "stretch",
        gap: "12vw",
        padding: "0 8vw",
      }}
    >
      {/* ── COL 1 — heading + subheading ── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, flexShrink: 0, width: "42vw" }}>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.92, letterSpacing: "-3px" }}>
          {HEADING_LINES.map((line, i) => (
            <span
              key={i}
              ref={(el) => { headingRefs.current[i] = el }}
              style={{
                fontFamily: "Sentient",
                fontWeight: 400,
                fontSize: "clamp(48px, 6.9vw, 100px)",
                color: isDark ? "var(--dm-heading)" : "var(--lm-heading)",
                transition: COLOR_TRANSITION,
                display: "block",
                whiteSpace: "nowrap",
              }}
            >
              {line}
            </span>
          ))}
        </div>
        <p
          ref={subheadRef}
          style={{
            fontFamily: "General Sans",
            fontWeight: 500,
            fontSize: "clamp(13px, 1.4vw, 20px)",
            lineHeight: 1.5,
            color: isDark ? "var(--dm-sub)" : "var(--lm-casestudy-body)",
            transition: COLOR_TRANSITION,
            margin: 0,
            whiteSpace: "pre-line",
            maxWidth: 300,
          }}
        >
          {"Hand-mind combination paired\nwith self-reflection enhances my craft every single day."}
        </p>
      </div>

      {/* ── GRAPHIC — quotes + play, pinned to bottom ── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", flexShrink: 0, paddingBottom: "8vh" }}>
        <div ref={graphicRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 }}>
          {/* Quotes square */}
          {/* <div
            className="info-graphic-shape"
            style={{
              width: 140,
              height: 140,
              border: isDark ? "1px solid #444" : "1px solid #c4c4c4",
              position: "relative",
              padding: 12,
              transition: "border-color 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 10,
                fontSize: 10,
                color: isDark ? "#888" : "#9c9c9c",
                fontFamily: "Clash Grotesk",
                transition: COLOR_TRANSITION,
              }}
            >
              &quot;
            </div>
            <div
              style={{
                position: "absolute",
                top: 8,
                right: 10,
                fontSize: 10,
                color: isDark ? "#888" : "#9c9c9c",
                fontFamily: "Clash Grotesk",
                transition: COLOR_TRANSITION,
              }}
            >
              &quot;
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gridTemplateRows: "1fr 1fr",
                height: "100%",
                alignItems: "center",
                justifyItems: "center",
                fontSize: 14,
                fontFamily: "General Sans",
                fontWeight: 500,
                color: isDark ? "#aaa" : "#585858",
                paddingTop: 16,
                transition: COLOR_TRANSITION,
              }}
            >
              <span>Q</span><span>U</span><span>O</span>
              <span>T</span><span>E</span><span>S</span>
            </div>
          </div> */}
          {/* Connecting circle — edge-to-edge with square */}
          {/* <div
            style={{
              width: 40,
              height: 40,
              border: isDark ? "1px solid #444" : "1px solid #c4c4c4",
              borderRadius: "50%",
              marginTop: 0,
              transition: "border-color 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          /> */}
          {/* Play diamond — marginTop 29 offsets the ~29px visual overhang of a 140px square rotated 45° */}
          {/* <div
            className="info-graphic-shape"
            style={{
              width: 140,
              height: 140,
              border: isDark ? "1px solid #444" : "1px solid #c4c4c4",
              transform: "rotate(45deg)",
              marginTop: 29,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "border-color 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                border: isDark ? "1px solid #333" : "1px solid #b0b0b0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "border-color 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span
                style={{
                  transform: "rotate(-45deg)",
                  fontSize: 13,
                  color: isDark ? "#aaa" : "#585858",
                  letterSpacing: 2,
                  fontFamily: "General Sans",
                  transition: COLOR_TRANSITION,
                }}
              >
                PLAY
              </span>
            </div>
          </div> */}
        </div>
      </div>

      {/* ── COL 3 — bio1 ── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "30vw", flexShrink: 0 }}>
        <div ref={bio1Ref} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* Circular Placeholder Image */}
          <div style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "#333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            flexShrink: 0,
          }}>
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
              fontSize: "clamp(18px, 2.5vw, 36px)",
              lineHeight: 1.25,
              color: isDark ? "var(--dm-heading2)" : "var(--lm-heading2)",
              transition: COLOR_TRANSITION,
              margin: 0,
            }}
          >
            Dharam is the kind of designer who ends up rewriting the copy, redoing the research, and pushing the last commit.</p>
        </div>
      </div>

      {/* ── COL 4 — bio2 + timeline ── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flexShrink: 0, width: "fit-content" }}>
        <div style={{ display: "flex", gap: "4vw", alignItems: "flex-start" }}>
          {/* Left Column (Bios) */}
          <div ref={bio2Ref as any} style={{ display: "flex", flexDirection: "column", gap: "8vh", width: "24vw", flexShrink: 0 }}>
            <p
              style={{
                fontFamily: "General Sans",
                fontWeight: 400,
                fontSize: "clamp(16px, 1.5vw, 22px)",
                lineHeight: 1.4,
                color: isDark ? "#fff" : "var(--lm-heading)",
                transition: COLOR_TRANSITION,
                margin: 0,
              }}
            >
              Currently works for IU Innovates (IU&apos;s YC) as a Product Designer and a design mentor.
            </p>
            <p
              style={{
                fontFamily: "General Sans",
                fontWeight: 400,
                fontSize: "clamp(16px, 1.5vw, 22px)",
                lineHeight: 1.4,
                color: isDark ? "#888" : "var(--lm-casestudy-body-light)",
                transition: COLOR_TRANSITION,
                margin: 0,
              }}
            >
              Previously a Founding Designer at an XR startup, wearing multiple hats and collaborating with CEO and cross-functional team.
            </p>
            <p
              style={{
                fontFamily: "General Sans",
                fontWeight: 400,
                fontSize: "clamp(16px, 1.5vw, 22px)",
                lineHeight: 1.4,
                color: isDark ? "#888" : "var(--lm-casestudy-body-light)",
                transition: COLOR_TRANSITION,
                margin: 0,
              }}
            >
              Also worked for the design team of Indiana University. Redesigned 4 local campus websites and impacted information navigation for over 10,000+ students.
            </p>
          </div>

          {/* Right Column — design / build stack + quick links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20, flexShrink: 0, maxWidth: 280 }}>
            <p
              ref={toolsRef}
              style={{
                fontFamily: "General Sans, sans-serif",
                fontWeight: 500,
                fontSize: "clamp(12px, 1vw, 15px)",
                lineHeight: 1.5,
                color: isDark ? "#aaa" : "var(--lm-heading2)",
                transition: COLOR_TRANSITION,
                margin: 0,
              }}
            >
              Portfolio designed in Figma, Implemented in Cursor + Antigravity, Iterated with floop.
              <br /><br />
              Quick links:
            </p>
            <nav ref={quickLinksRef} aria-label="Quick links">
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 10,
                }}
              >
                {QUICK_LINKS.map(({ label, href }) => {
                  const isInternal = href.startsWith("/")
                  const linkBase = isDark ? "#888" : "var(--lm-casestudy-body-light)"
                  const linkHover = isDark ? "#ccc" : "var(--lm-heading)"
                  const linkBorderHover = isDark ? "#666" : "var(--lm-heading2)"
                  const linkStyle = {
                    fontFamily: "General Sans, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(12px, 1vw, 14px)",
                    color: linkBase,
                    textDecoration: "none",
                    borderBottom: "1px solid transparent",
                    paddingBottom: 2,
                    transition: `${COLOR_TRANSITION}, border-bottom-color 0.2s ease`,
                  } as const
                  const hoverIn = (e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.currentTarget.style.color = linkHover
                    e.currentTarget.style.borderBottomColor = linkBorderHover
                  }
                  const hoverOut = (e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.currentTarget.style.color = linkBase
                    e.currentTarget.style.borderBottomColor = "transparent"
                  }
                  if (isInternal) {
                    return (
                      <li key={href + label}>
                        <Link href={href} style={linkStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                          {label}
                        </Link>
                      </li>
                    )
                  }
                  const isMailto = href.startsWith("mailto:")
                  return (
                    <li key={href + label}>
                      <a
                        href={href}
                        {...(isMailto ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        style={linkStyle}
                        onMouseEnter={hoverIn}
                        onMouseLeave={hoverOut}
                      >
                        {label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
