"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import styles from "./Hero.module.css"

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
    <div ref={containerRef} className={styles.container}>
      <div className={styles.inner}>
        {/* LEFT HERO HEADING */}
        <div className={styles.heading}>
          <span className={`${styles.word} hero-word`}>Thinking</span>
          <span className={`${styles.word} hero-word`}>through</span>
          <span className={`${styles.word} hero-word`}>making</span>
        </div>

        {/* RIGHT — VIDEO + BIO */}
        <div className={`${styles.rightSection} hero-right`}>
          <div className={styles.imageWrapper}>
            <img
              src="/hero-img.webp"
              alt="Dharam Lokhandwala"
              width={440}
              height={370}
              style={{ objectFit: "cover" }}
            />
          </div>

          <p className={`${styles.mainBio} hero-bio`}>
            This is what AI in design feels like right now (blurry).
            <br />
            <br />
            I&apos;m learning through building with AI tools (Claude Code, Cursor, Antigravity, Midjourney, SubFrame,
            MagicPatterns, etc).
          </p>
        </div>

        {/* BOTTOM LEFT — Dharam is a designer */}
        <p className={`${styles.secondaryBio} hero-bio-secondary`}>
          Dharam is a designer who implements his designs through code.
        </p>
      </div>
    </div>
  )
}
