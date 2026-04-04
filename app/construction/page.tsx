"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useTheme } from "@/context/ThemeContext"

const EASE_OUT = [0.16, 1, 0.3, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EASE_OUT,
      delay: 0.08 * i,
    },
  }),
}

/**
 * Edit this list only — paths are under `public/`.
 * Three slots: top-left, top-right, bottom-left (balanced around center copy).
 */
const CONSTRUCTION_PIECES: Array<{ src: string; title: string }> = [
  { src: "/construction/The-Eight-Cyril.webp", title: "The eight by Cyril E Power" },
  { src: "/construction/Hokusai.webp", title: "Hietsu no sakai tsuribashi by Hokusai" },
  { src: "/construction/Camille-Corot.webp", title: "A Village Street in Dardagny by Camille Corot" },
]

const FRAME_FALLBACK_BG = "#D9D9D9"

const CAPTION_STYLE: React.CSSProperties = {
  fontFamily: "General Sans, sans-serif",
  fontSize: "clamp(0.62rem, 1.25vw, 0.72rem)",
  fontWeight: 500,
  color: "#9c9c9c",
  letterSpacing: "0.04em",
  lineHeight: 1.35,
  margin: 0,
  maxWidth: "100%",
}

/** Fixed layout per slot (viewport-safe). Not tied to content — edit CONSTRUCTION_PIECES instead. */
const LAYOUT_SLOTS: Array<{
  id: string
  captionAlign: "left" | "right" | "center"
  wrapperStyle: React.CSSProperties
  boxStyle: React.CSSProperties
}> = [
  {
    id: "tl",
    captionAlign: "left",
    wrapperStyle: {
      position: "absolute",
      left: "10%",
      top: "6%",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 8,
    },
    boxStyle: {
      width: "clamp(68px, 15vw, 200px)",
      height: "clamp(160px, 28vh, 320px)",
      flexShrink: 0,
      borderRadius: 0,
    },
  },
  {
    id: "tr",
    captionAlign: "right",
    wrapperStyle: {
      position: "absolute",
      right: "5%",
      top: "7%",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 8,
    },
    boxStyle: {
      width: "clamp(200px, 45vw, 600px)",
      height: "clamp(200px, 30vh, 400px)",
      flexShrink: 0,
      borderRadius: 0,
    },
  },
  {
    id: "bl",
    captionAlign: "left",
    wrapperStyle: {
      position: "absolute",
      left: "25%",
      bottom: "10%",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 8,
    },
    boxStyle: {
      width: "clamp(120px, 26vw, 260px)",
      height: "clamp(140px, 26vmin, 280px)",
      flexShrink: 0,
      borderRadius: 0,
    },
  },
]

export default function ConstructionPage() {
  const router = useRouter()
  const { setTheme } = useTheme()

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

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100svh",
        width: "100%",
        maxWidth: "100vw",
        background: "#ffffff",
        color: "#202020",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "relative",
          minHeight: "100svh",
          width: "100%",
          maxWidth: "100vw",
          margin: 0,
          boxSizing: "border-box",
          paddingLeft: "clamp(16px, 4vw, 44px)",
          paddingRight: "clamp(16px, 4vw, 44px)",
          paddingTop: "clamp(20px, 4vh, 48px)",
          paddingBottom: "clamp(72px, 11vh, 120px)",
        }}
      >
        {LAYOUT_SLOTS.map((layout, index) => {
          const piece = CONSTRUCTION_PIECES[index]
          const hasImage = Boolean(piece?.src?.trim())

          return (
            <motion.div
              key={layout.id}
              custom={index}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                ...layout.wrapperStyle,
                pointerEvents: "none",
                zIndex: 0,
              }}
            >
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  background: FRAME_FALLBACK_BG,
                  ...layout.boxStyle,
                }}
              >
                {hasImage ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local static assets from /public
                  <img
                    src={piece!.src}
                    alt={piece!.title}
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : null}
              </div>
              {piece?.title ? (
                <p
                  style={{
                    ...CAPTION_STYLE,
                    textAlign: layout.captionAlign,
                  }}
                >
                  {piece.title}
                </p>
              ) : null}
            </motion.div>
          )
        })}

        <motion.div
          custom={LAYOUT_SLOTS.length}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(16px, 5vw, 40px)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              pointerEvents: "auto",
              textAlign: "center",
              maxWidth: "min(88vw, 400px)",
            }}
          >
            <h1
              style={{
                fontFamily: "General Sans, sans-serif",
                fontWeight: 600,
                fontSize: "clamp(1.02rem, 2.6vw, 1.4rem)",
                lineHeight: 1.38,
                letterSpacing: "-0.02em",
                margin: 0,
                color: "#202020",
              }}
            >
              The case study is under construction.
              <br />
              But look at these art pieces.
            </h1>
            <Link
              href="/"
              className="go-back-link"
              style={{
                display: "inline-block",
                marginTop: "clamp(18px, 3.5vh, 28px)",
                fontFamily: "Clash Grotesk, sans-serif",
                fontWeight: 500,
                fontSize: 20,
                color: "#7a7a7a",
                letterSpacing: "-0.6px",
                lineHeight: 0.9,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              GO BACK
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
