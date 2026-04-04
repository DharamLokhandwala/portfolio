"use client"

import { useCallback, useEffect, useRef } from "react"

const STRENGTH = 0.18
const MAX_OFFSET = 14
const LERP = 0.22

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

const NAV_LABEL_STYLE = {
  fontFamily: "Clash Grotesk",
  fontWeight: 500,
  fontSize: 20,
  letterSpacing: "-0.6px",
  lineHeight: 0.9,
} as const

const NAV_LABEL_COLOR = "#7a7a7a"
const NAV_LABEL_ACTIVE_COLOR = "#202020"

type Props = {
  label: string
  active: boolean
  onSelect: () => void
}

export default function PlayCategoryNavButton({ label, active, onSelect }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const rafRef = useRef<number>(0)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  const applyTransform = useCallback(() => {
    const el = textRef.current
    if (!el) return
    const { x, y } = currentRef.current
    el.style.transform = `translate(${x}px, ${y}px)`
  }, [])

  const tick = useCallback(() => {
    rafRef.current = 0
    const { x: cx, y: cy } = currentRef.current
    const { x: tx, y: ty } = targetRef.current
    currentRef.current = {
      x: cx + (tx - cx) * LERP,
      y: cy + (ty - cy) * LERP,
    }
    applyTransform()

    const stillMoving =
      Math.abs(tx - currentRef.current.x) > 0.04 || Math.abs(ty - currentRef.current.y) > 0.04

    if (stillMoving) {
      rafRef.current = requestAnimationFrame(tick)
    }
  }, [applyTransform])

  const startLoop = useCallback(() => {
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotionRef.current) return
    const btn = buttonRef.current
    if (!btn) return
    const r = btn.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    targetRef.current = {
      x: clamp((e.clientX - cx) * STRENGTH, -MAX_OFFSET, MAX_OFFSET),
      y: clamp((e.clientY - cy) * STRENGTH, -MAX_OFFSET, MAX_OFFSET),
    }
    startLoop()
  }

  const handleMouseLeave = () => {
    targetRef.current = { x: 0, y: 0 }
    if (reducedMotionRef.current) {
      currentRef.current = { x: 0, y: 0 }
      applyTransform()
      return
    }
    startLoop()
  }

  useEffect(() => () => stopLoop(), [stopLoop])

  return (
    <button
      ref={buttonRef}
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...NAV_LABEL_STYLE,
        color: active ? NAV_LABEL_ACTIVE_COLOR : NAV_LABEL_COLOR,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
        whiteSpace: "nowrap",
        transition: "color 0.2s ease",
        pointerEvents: "auto",
      }}
    >
      <span
        ref={textRef}
        style={{
          display: "inline-block",
          willChange: "transform",
        }}
      >
        {label}
      </span>
    </button>
  )
}
