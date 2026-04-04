"use client"

import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTheme } from "@/context/ThemeContext"

gsap.registerPlugin(ScrollTrigger)

/** Vertical space between major blocks on mobile case study */
const MOBILE_CS_SECTION_GAP = 100

// ── Data types ────────────────────────────────────────────────────────────

export interface MediaItem {
  type: "img" | "video"
  src: string
  alt?: string
  caption: string
}

export interface TextSection {
  heading: string
  items: Array<{ label: string; text: string }>
}

export interface CaseStudyData {
  loaderText: string
  /** Title string — use \n for line breaks */
  title: string
  coverImg: { src: string; alt: string }
  overview: string
  role: string
  tools: string
  /** One or more text sections (process, pivots, etc.) */
  textSections: TextSection[]
  media: MediaItem[]
  impactHeading: string
  impactBody: string
  takeaway: string
}

// ── Shared styles ─────────────────────────────────────────────────────────

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "Clash Grotesk",
  fontSize: "0.72rem",
  letterSpacing: "1.5px",
  color: "var(--lm-caption-heading)",
  marginBottom: 6,
  fontWeight: 500,
  textTransform: "uppercase",
}

const BODY: React.CSSProperties = {
  fontFamily: "General Sans",
  fontSize: "0.95rem",
  lineHeight: 1.6,
  color: "var(--lm-casestudy-body)",
  margin: 0,
  fontWeight: 500,
}

const BODY_LIGHT: React.CSSProperties = {
  fontFamily: "General Sans",
  fontSize: "0.95rem",
  lineHeight: 1.6,
  color: "var(--lm-casestudy-body-light)",
  margin: 0,
  fontWeight: 400,
}

// ── Component ─────────────────────────────────────────────────────────────

interface Props {
  data: CaseStudyData
  contentReady: boolean
}

export default function MobileCaseStudy({ data, contentReady }: Props) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTheme("light")
  }, [setTheme])

  // Run scroll animations only after loader completes so opacity is 1
  useEffect(() => {
    if (!contentReady) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".m-cs-section").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [contentReady])

  return (
    <div
      ref={containerRef}
      style={{ background: "var(--light-bg)", overflowX: "hidden", minHeight: "100svh" }}
    >
      {/* ── Fixed header ── */}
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
          background: "rgba(249,249,249,0.92)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            fontFamily: "Clash Grotesk",
            fontWeight: 500,
            fontSize: 15,
            color: "#7a7a7a",
            letterSpacing: "-0.3px",
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
          }}
        >
          ← back
        </button>
      </nav>

      {/* ── Scrollable content ── */}
      <div
        style={{
          paddingTop: 52,
          display: "flex",
          flexDirection: "column",
          gap: MOBILE_CS_SECTION_GAP,
        }}
      >
        {/* Hero: title + cover image */}
        <div className="m-cs-section" style={{ padding: "36px 20px 0" }}>
          <h1
            style={{
              fontFamily: "Sentient",
              fontSize: "clamp(34px, 9.5vw, 58px)",
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: "-2px",
              color: "var(--lm-heading)",
              whiteSpace: "pre-line",
              margin: "0 0 24px",
            }}
          >
            {data.title}
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.coverImg.src}
            alt={data.coverImg.alt}
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* Overview */}
        <div className="m-cs-section" style={{ padding: "0 20px" }}>
          <h3 style={LABEL_STYLE}>OVERVIEW</h3>
          <p style={BODY}>{data.overview}</p>
        </div>

        {/* Role + Tools */}
        <div
          className="m-cs-section"
          style={{ display: "flex", gap: 24, padding: "0 20px" }}
        >
          <div style={{ flex: 1 }}>
            <h3 style={LABEL_STYLE}>ROLE</h3>
            <p style={BODY_LIGHT}>{data.role}</p>
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={LABEL_STYLE}>TOOLS</h3>
            <p style={BODY_LIGHT}>{data.tools}</p>
          </div>
        </div>

        {/* Text sections (process, pivots, etc.) */}
        {data.textSections.map((section, si) => (
          <div key={si} className="m-cs-section" style={{ padding: "0 20px" }}>
            <h2
              style={{
                fontFamily: "Sentient",
                fontSize: "clamp(22px, 6.5vw, 38px)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-1px",
                color: "var(--lm-heading)",
                margin: "0 0 28px",
              }}
            >
              {section.heading}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {section.items.map((item, ii) => (
                <div key={ii} style={{ paddingLeft: ii % 2 === 1 ? 16 : 0 }}>
                  <h3 style={LABEL_STYLE}>{item.label}</h3>
                  <p style={BODY_LIGHT}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Media */}
        <div
          className="m-cs-section"
          style={{
            padding: "0 20px",
            display: "flex",
            flexDirection: "column",
            gap: 48,
          }}
        >
          {data.media.map((item, i) => (
            <div key={i}>
              {item.type === "video" ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    objectFit: "cover",
                    display: "block",
                    background: "#eef2fb",
                  }}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.alt ?? ""}
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
              {item.caption && (
                <p
                  style={{
                    fontFamily: "General Sans",
                    fontSize: "0.75rem",
                    color: "var(--lm-caption-heading)",
                    margin: "6px 0 0",
                    lineHeight: 1.4,
                  }}
                >
                  {item.caption}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Impact */}
        <div className="m-cs-section" style={{ padding: "0 20px" }}>
          <h2
            style={{
              fontFamily: "General Sans",
              fontSize: "clamp(20px, 5.5vw, 34px)",
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: "-0.5px",
              color: "var(--lm-casestudy-body)",
              margin: "0 0 14px",
            }}
          >
            {data.impactHeading}
          </h2>
          <p style={BODY}>{data.impactBody}</p>
        </div>

        {/* Takeaway */}
        <div className="m-cs-section" style={{ padding: "0 20px 80px" }}>
          <h3 style={LABEL_STYLE}>TAKEAWAY / LEARNING</h3>
          <h2
            style={{
              fontFamily: "General Sans",
              fontSize: "clamp(20px, 5.5vw, 34px)",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.5px",
              color: "var(--lm-casestudy-body)",
              margin: 0,
            }}
          >
            {data.takeaway}
          </h2>
        </div>

      </div>
    </div>
  )
}
