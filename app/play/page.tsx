"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import PlayCategoryNavButton from "@/components/play/PlayCategoryNavButton"
import ImageCard from "@/components/ImageCard"
import { useTheme } from "@/context/ThemeContext"
import MobilePlayPage from "@/components/mobile/MobilePlayPage"
import { useIsMobile } from "@/hooks/useIsMobile"

const GAP = 100

// ── Card data (single row) — edit here ───────────────────────────────────

type PlayCardSpec = {
  bg: string
  w: number
  h: number
  title: string
  src?: string
}

type PlayCategoryId = "experiments" | "taste"

/** Experiments tab — horizontal row of cards */
const EXPERIMENT_CARDS: PlayCardSpec[] = [
  { bg: "#e2e2e2", w: 860, h: 500, title: "Landing page to sign up for waitlist", src: "/play/floop-website.webm" },
  { bg: "#e2e2e2", w: 500, h: 500, title: "An alternative to cards with images", src: "/play/website-hover.webm" },
  { bg: "#e2e2e2", w: 860, h: 500, title: "Small interactions, big difference", src: "/play/comment-mode.webm" },
  { bg: "#e2e2e2", w: 860, h: 500, title: "Visual acknowledgement of element selection", src: "/play/element-selector.webm" },
  { bg: "#e2e2e2", w: 860, h: 500, title: "A tool to find your taste", src: "/play/whatismytaste.webm" },
]

/** Taste tab — separate list (add `src` for images/videos under public/play/) */
const TASTE_CARDS: PlayCardSpec[] = [
  { bg: "#e8e4de", w: 300, h: 450, title: "OB4 by Teenage Engineering", src: "/play/taste/ob4.webp" },
  { bg: "#d4c8b8", w: 400, h: 420, title: "Gosu Teapot by Kihara", src: "/play/taste/gosu.webp" },
  { bg: "#d4c8b8", w: 360, h: 420, title: "Metric by Brew Watches", src: "/play/taste/metric.webp" },
  { bg: "#d4c8b8", w: 360, h: 420, title: "Facet Cabinet by Stefan Scholten for HAY", src: "/play/taste/cabinet.webp" },
]

const PLAY_GALLERIES: Record<PlayCategoryId, PlayCardSpec[]> = {
  experiments: EXPERIMENT_CARDS,
  taste: TASTE_CARDS,
}

const PLAY_NAV = [
  { id: "experiments" as const, label: "Experiments" },
  { id: "taste" as const, label: "Taste" },
]

// ── Route shell ───────────────────────────────────────────────────────────

export default function PlayPage() {
  const isMobile = useIsMobile()
  return isMobile ? (
    <MobilePlayPage galleries={PLAY_GALLERIES} />
  ) : (
    <DesktopPlayPage />
  )
}

// ── Desktop layout ────────────────────────────────────────────────────────

function DesktopPlayPage() {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [category, setCategory] = useState<PlayCategoryId>("experiments")
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTheme("light")
  }, [setTheme])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router])

  useEffect(() => {
    const el = scrollContainerRef.current
    if (el) el.scrollLeft = 0
  }, [category])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault()
        container.scrollLeft += e.deltaY
      }
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [])

  const cards = PLAY_GALLERIES[category]

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "var(--light-bg)",
          zIndex: 0,
        }}
      >
        <div
          ref={scrollContainerRef}
          style={{
            position: "absolute",
            inset: 0,
            overflowX: "scroll",
            overflowY: "hidden",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "100%",
              padding: "100px 80px 40px 36px",
              width: "max-content",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", gap: GAP, alignItems: "flex-start" }}>
              {cards.map((item, i) => (
                <ImageCard
                  key={`${category}-${i}`}
                  bg={item.bg}
                  height={item.h}
                  src={item.src}
                  width={item.w}
                  title={item.title}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Navbar
        activeSection="play"
        collapsed
        onItemClick={(section) => {
          if (section !== "play") router.push("/")
        }}
      />

      <div
        role="tablist"
        aria-label="Gallery categories"
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "clamp(16px, 2.5vw, 36px)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {PLAY_NAV.map(({ id, label }) => (
          <PlayCategoryNavButton
            key={id}
            label={label}
            active={category === id}
            onSelect={() => setCategory(id)}
          />
        ))}
      </div>
    </>
  )
}
