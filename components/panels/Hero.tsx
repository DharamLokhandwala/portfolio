"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

interface HeroProps {
  /** When true (after site loader), run staggered entrance: heading → bottom bio → right column */
  revealAfterLoader?: boolean
}

export default function Hero({ revealAfterLoader = false }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!revealAfterLoader) return

    const container = containerRef.current
    if (!container) return

    // `from()` animates TO the element's current computed state. After `set({ opacity: 0 })`,
    // that "end" state was still 0 — so the tween had nowhere to go. `fromTo` fixes that.
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
      })

      tl.fromTo(
        ".hero-word",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          stagger: { each: 0.085, ease: "power1.out" },
        }
      )

      tl.fromTo(
        ".hero-bio-secondary",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.52 },
        "+=0.1"
      )

      tl.fromTo(
        ".hero-right",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55 },
        "+=0.1"
      )
    }, container)

    return () => ctx.revert()
  }, [revealAfterLoader])

  return (
    <div
      ref={containerRef}
      style={{
        width: "100vw",
        height: "100vh",
        background: "transparent",
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* LEFT HERO HEADING */}
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 114,
          width: 650,
          lineHeight: 0.9,
          letterSpacing: "-12px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span
          className="hero-word"
          style={{
            fontFamily: "Sentient",
            fontWeight: 400,
            fontSize: 160,
            color: "var(--lm-heading)",
            display: "block",
          }}
        >
          Thinking
        </span>
        <span
          className="hero-word"
          style={{
            fontFamily: "Sentient",
            fontWeight: 400,
            fontSize: 160,
            color: "var(--lm-heading)",
            display: "block",
          }}
        >
          through
        </span>
        <span
          className="hero-word"
          style={{
            fontFamily: "Sentient",
            fontWeight: 400,
            fontSize: 160,
            color: "var(--lm-heading)",
            display: "block",
          }}
        >
          making
        </span>
      </div>

      {/* RIGHT — VIDEO + BIO */}
      <div
        className="hero-right"
        style={{
          position: "absolute",
          left: "55%",
          top: 120,
        }}
      >
        <div className="hero-video" style={{ objectPosition: "top" }}>
          <img
            src="/hero-img.webp"
            alt="Dharam Lokhandwala"
            width={440}
            height={370}
            style={{ width: 440, height: 370, objectFit: "cover", display: "block" }}
          />
        </div>

        <p
          className="hero-bio"
          style={{
            fontFamily: "General Sans",
            fontWeight: 500,
            fontSize: 22,
            lineHeight: 1.5,
            color: "var(--lm-heading2)",
            width: 440,
            margin: "28px 0 0 0",
          }}
        >
          This is what AI in design feels like right now (blurry).
          <br />
          <br />
          I&apos;m learning through building with AI tools (Claude Code, Cursor, Antigravity, Midjourney, SubFrame,
          MagicPatterns, etc).
        </p>
      </div>

      {/* BOTTOM LEFT — Dharam is a designer */}
      <p
        className="hero-bio-secondary"
        style={{
          position: "absolute",
          bottom: 100,
          left: 36,
          maxWidth: 520,
          margin: 0,
          fontFamily: "General Sans, sans-serif",
          fontWeight: 500,
          fontSize: 36,
          lineHeight: 1.2,
          color: "var(--lm-heading2)",
        }}
      >
        Dharam is a designer who implements his designs through code.
      </p>
    </div>
  )
}
