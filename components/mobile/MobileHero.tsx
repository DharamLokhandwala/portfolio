"use client"
import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

interface MobileHeroProps {
  revealAfterLoader?: boolean
}

export default function MobileHero({ revealAfterLoader = false }: MobileHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!revealAfterLoader) return
    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
      })
      tl.fromTo(
        ".m-hero-word",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: { each: 0.075, ease: "power1.out" },
        }
      )
      tl.fromTo(
        ".m-hero-img",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.06"
      )
      tl.fromTo(
        ".m-hero-bio",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.48 },
        "-=0.04"
      )
      tl.fromTo(
        ".m-hero-tagline",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45 },
        "-=0.04"
      )
    }, container)

    return () => ctx.revert()
  }, [revealAfterLoader])

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100svh",
        padding: "80px 20px 52px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 32,
        boxSizing: "border-box",
      }}
    >
      {/* Heading */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          lineHeight: 0.9,
          letterSpacing: "-4px",
        }}
      >
        {["Thinking", "through", "making"].map((word) => (
          <span
            key={word}
            className="m-hero-word"
            style={{
              fontFamily: "Sentient",
              fontWeight: 400,
              fontSize: "clamp(56px, 18vw, 100px)",
              color: "var(--lm-heading)",
              display: "block",
            }}
          >
            {word}
          </span>
        ))}
      </div>
      {/* Tagline */}
      <p
        className="m-hero-tagline"
        style={{
          fontFamily: "General Sans",
          fontWeight: 500,
          fontSize: "clamp(20px, 5.5vw, 30px)",
          lineHeight: 1.25,
          color: "var(--lm-heading2)",
          margin: 0,
        }}
      >
        Dharam is a designer who implements his designs through code.
      </p>

      {/* Image */}
      <div className="m-hero-img" style={{ width: "100%", flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-img.webp"
          alt="Dharam Lokhandwala"
          style={{
            width: "100%",
            height: 240,
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
      </div>
      

      {/* Bio */}
      <p
        className="m-hero-bio"
        style={{
          fontFamily: "General Sans",
          fontWeight: 500,
          fontSize: 15,
          lineHeight: 1.6,
          color: "var(--lm-heading2)",
          margin: 0,
        }}
      >
        This is what AI in design feels like right now (blurry).
        <br />
        <br />
        I&apos;m learning through building with AI tools (Claude Code, Cursor,
        Antigravity, Midjourney, SubFrame, MagicPatterns, etc).
      </p>

      
    </div>
  )
}
