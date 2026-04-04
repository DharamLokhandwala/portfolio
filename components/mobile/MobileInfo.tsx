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
]

export default function MobileInfo() {
  const { setTheme } = useTheme()
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRefs = useRef<(HTMLSpanElement | null)[]>([])
  const contentRef = useRef<HTMLDivElement>(null)

  // Switch theme based on how much of the section is visible
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.25) {
            setTheme("dark")
          } else if (entry.intersectionRatio < 0.08) {
            setTheme("light")
          }
        })
      },
      { threshold: [0, 0.08, 0.25] }
    )

    observer.observe(el)
    return () => observer.disconnect()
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

  return (
    <div
      ref={sectionRef}
      id="mobile-info-section"
      style={{
        background: "#202020",
        minHeight: "100svh",
        padding: "64px 20px 72px",
        display: "flex",
        flexDirection: "column",
        gap: 48,
        boxSizing: "border-box",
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
                fontSize: "clamp(40px, 11vw, 72px)",
                color: "#f4f4f4",
                display: "block",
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
            fontSize: 13,
            lineHeight: 1.5,
            color: "#666",
            margin: "18px 0 0",
            letterSpacing: 0,
          }}
        >
          Hand-mind combination paired with self-reflection enhances craft
        </p>
      </div>

      {/* Bio content */}
      <div
        ref={contentRef}
        style={{ display: "flex", flexDirection: "column", gap: 32 }}
      >
        {/* Headshot + intro */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 72,
              height: 72,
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
              fontSize: 15,
              lineHeight: 1.4,
              color: "#d9d9d9",
              margin: 0,
            }}
          >
            Dharam is the kind of designer who ends up rewriting the copy,
            redoing the research, and pushing the last commit.
          </p>
        </div>

        {/* Bio paragraphs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 15,
              lineHeight: 1.55,
              color: "#fff",
              margin: 0,
            }}
          >
            Currently works for IU Innovates (IU&apos;s YC) as a Product
            Designer and a design mentor.
          </p>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 15,
              lineHeight: 1.55,
              color: "#888",
              margin: 0,
            }}
          >
            Previously a Founding Designer at an XR startup, wearing multiple
            hats and collaborating with CEO and cross-functional team.
          </p>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 400,
              fontSize: 15,
              lineHeight: 1.55,
              color: "#888",
              margin: 0,
            }}
          >
            Also worked for the design team of Indiana University. Redesigned 4
            local campus websites and impacted information navigation for over
            10,000+ students.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.08)" }} />

        {/* Tools note + quick links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <p
            style={{
              fontFamily: "General Sans",
              fontWeight: 500,
              fontSize: 12,
              lineHeight: 1.6,
              color: "#555",
              margin: 0,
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
              color: "#555",
              margin: 0,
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
              gap: 12,
            }}
          >
            {QUICK_LINKS.map(({ label, href }) => {
              const isInternal = href.startsWith("/")
              const isMailto = href.startsWith("mailto:")
              const linkStyle = {
                fontFamily: "General Sans",
                fontWeight: 400,
                fontSize: 15,
                color: "#888",
                textDecoration: "none",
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
