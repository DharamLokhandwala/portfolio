"use client"

import { useLayoutEffect, useRef } from "react"

const DEFAULT_TEXT = "design is a mindset"
const TYPE_MS = 65
const PAUSE_BEFORE_EXIT_MS = 400
const CURSOR_BLINK_MS = 500
const FADE_OUT_MS = 400

export interface LoaderProps {
  onComplete: () => void
  /** String typed by the typewriter (supports newlines). Defaults to the home line. */
  text?: string
  /** Full-viewport loader background (hex or CSS color). */
  backgroundColor?: string
  /** Typewriter + cursor color. */
  textColor?: string
}

const LANDING_BG = "#101010"
const LANDING_TEXT = "#fff"

export default function Loader({
  onComplete,
  text = DEFAULT_TEXT,
  backgroundColor = LANDING_BG,
  textColor = LANDING_TEXT,
}: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null)
  const typedRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const finishedRef = useRef(false)

  const finish = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    const loader = loaderRef.current
    if (loader) loader.style.display = "none"
    onComplete()
  }

  useLayoutEffect(() => {
    finishedRef.current = false

    const loader = loaderRef.current
    const typed = typedRef.current
    const cursor = cursorRef.current
    if (!loader || !typed || !cursor) return

    let cancelled = false
    let typeInterval: ReturnType<typeof setInterval> | null = null
    let cursorInterval: ReturnType<typeof setInterval> | null = null
    let pauseTimeout: ReturnType<typeof setTimeout> | null = null
    let fadeTimeout: ReturnType<typeof setTimeout> | null = null
    let cursorBlinkOn = true

    const clearTimers = () => {
      if (typeInterval) clearInterval(typeInterval)
      if (cursorInterval) clearInterval(cursorInterval)
      if (pauseTimeout) clearTimeout(pauseTimeout)
      if (fadeTimeout) clearTimeout(fadeTimeout)
      typeInterval = null
      cursorInterval = null
      pauseTimeout = null
      fadeTimeout = null
    }

    loader.style.opacity = "1"

    cursorInterval = setInterval(() => {
      if (cancelled || !cursor) return
      cursorBlinkOn = !cursorBlinkOn
      cursor.style.opacity = cursorBlinkOn ? "1" : "0"
    }, CURSOR_BLINK_MS)

    let i = 0
    typeInterval = setInterval(() => {
      if (cancelled || !typed) return
      typed.textContent = text.slice(0, i)
      i++
      if (i > text.length) {
        if (typeInterval) clearInterval(typeInterval)
        typeInterval = null
        if (cursorInterval) clearInterval(cursorInterval)
        cursorInterval = null
        cursor.style.opacity = "0"

        pauseTimeout = setTimeout(() => {
          if (cancelled) return
          loader.style.transition = `opacity ${FADE_OUT_MS}ms ease`
          loader.style.opacity = "0"
          fadeTimeout = setTimeout(() => {
            if (!cancelled) finish()
          }, FADE_OUT_MS)
        }, PAUSE_BEFORE_EXIT_MS)
      }
    }, TYPE_MS)

    return () => {
      cancelled = true
      clearTimers()
    }
  }, [onComplete, text])

  return (
    <div
      ref={loaderRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        width: "100vw",
        height: "100vh",
        background: backgroundColor,
        overflow: "hidden",
        pointerEvents: "auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(92vw, 880px)",
          fontFamily: "Sentient, serif",
          fontSize: "clamp(22px, 2.8vw, 44px)",
          fontWeight: 400,
          color: textColor,
          letterSpacing: -1,
          lineHeight: 1.25,
          pointerEvents: "none",
          textAlign: "center",
        }}
      >
        <span style={{ display: "inline", textAlign: "left" }}>
          <span ref={typedRef} style={{ whiteSpace: "pre-line" }} />
          <span ref={cursorRef} style={{ opacity: 1 }}>
            |
          </span>
        </span>
      </div>
    </div>
  )
}
