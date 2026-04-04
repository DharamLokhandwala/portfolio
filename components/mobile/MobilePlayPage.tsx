"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "@/context/ThemeContext"

type PlayCardSpec = {
  bg: string
  w: number
  h: number
  title: string
  src?: string
}

type PlayCategoryId = "experiments" | "taste"

interface MobilePlayPageProps {
  galleries: Record<PlayCategoryId, PlayCardSpec[]>
}

const VIDEO_EXT = /\.(webm|mp4|mov|ogg)(\?.*)?$/i

function isVideoSrc(src: string) {
  return VIDEO_EXT.test(src)
}

const PLAY_NAV = [
  { id: "experiments" as const, label: "Experiments" },
  { id: "taste" as const, label: "Taste" },
]

function MobilePlayCard({ card }: { card: PlayCardSpec }) {
  return (
    <div className="play-card" style={{ width: "100%", marginBottom: 16 }}>
      <div
        className="play-card-media"
        style={{
          width: "100%",
          aspectRatio: `${card.w} / ${card.h}`,
          background: card.bg,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {card.src &&
          (isVideoSrc(card.src) ? (
            <video
              src={card.src}
              autoPlay
              loop
              muted
              playsInline
              aria-label={card.title || "Video"}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <img
              src={card.src}
              alt={card.title || ""}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          ))}
      </div>
      {card.title && <p className="play-card-caption">{card.title}</p>}
    </div>
  )
}

export default function MobilePlayPage({ galleries }: MobilePlayPageProps) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [category, setCategory] = useState<PlayCategoryId>("experiments")
  const tabBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTheme("light")
  }, [setTheme])

  useEffect(() => {
    const bar = tabBarRef.current
    if (!bar) return
    const active = bar.querySelector<HTMLButtonElement>("[data-active='true']")
    active?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
  }, [category])

  const cards = galleries[category]

  const navColor = "#7a7a7a"
  const navTransition = "color 0.2s ease"

  return (
    <div style={{ background: "var(--light-bg)", minHeight: "100svh" }}>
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
            color: navColor,
            letterSpacing: "-0.3px",
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            transition: navTransition,
          }}
        >
          ← back
        </button>
        <span
          style={{
            fontFamily: "Clash Grotesk",
            fontWeight: 500,
            fontSize: 16,
            color: navColor,
            letterSpacing: "-0.4px",
          }}
        >
          play
        </span>
      </nav>

      <div
        style={{
          position: "fixed",
          top: 52,
          left: 0,
          right: 0,
          height: 44,
          zIndex: 99,
          background: "rgba(249,249,249,0.92)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          ref={tabBarRef}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            height: "100%",
            padding: "0 20px",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          {PLAY_NAV.map(({ id, label }) => (
            <button
              key={id}
              data-active={category === id}
              onClick={() => setCategory(id)}
              style={{
                fontFamily: "Clash Grotesk",
                fontWeight: 500,
                fontSize: 15,
                color: category === id ? "#202020" : "#9c9c9c",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
                letterSpacing: "-0.3px",
                transition: "color 0.2s ease",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ paddingTop: 96, padding: "96px 12px 48px" }}>
        {cards.map((card, i) => (
          <MobilePlayCard key={`${category}-${i}`} card={card} />
        ))}
      </div>
    </div>
  )
}
