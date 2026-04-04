"use client"

import { useRef, useLayoutEffect, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useScrollProgress } from "@/hooks/useScrollProgress"
import Navbar from "@/components/Navbar"
import { useTheme } from "@/context/ThemeContext"

gsap.registerPlugin(ScrollTrigger)

// Exported so child panels can pass it to GSAP's containerAnimation
export let mainScrollTrigger: gsap.core.Tween | null = null

interface HorizontalScrollProps {
  children: React.ReactNode
}

export default function HorizontalScroll({ children }: HorizontalScrollProps) {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const themeRef = useRef<'light' | 'dark'>('light')
  
  const trackRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const pinContainerRef = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress()
  const [collapsed, setCollapsed] = useState(false)
  const collapsedRef = useRef(false)
  const [activeSection, setActiveSection] = useState<"work" | "info" | "play">("work")
  const activeSectionRef = useRef<"work" | "info" | "play">("work")
  const isDarkBgRef = useRef(false)

  // iPad / tablet: fixed-position pinning often breaks native scroll; GSAP normalizer fixes touch → scroll linkage.
  useEffect(() => {
    if (typeof window === "undefined") return
    const needsTouchScrollFix =
      ScrollTrigger.isTouch > 0 ||
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0

    if (!needsTouchScrollFix) return

    ScrollTrigger.normalizeScroll(true)
    return () => {
      ScrollTrigger.normalizeScroll(false)
    }
  }, [])

  // Map trackpad structural horizontal gesture swipes securely into strictly linear vertical scrolls 
  // This explicitly empowers GSAP to process them gracefully alongside natural vertical maneuvers
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault() // Intercept history swipes
        window.scrollBy({ top: e.deltaX })
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [])

  // Tablets: no wheel events for finger drags — map horizontal pans to the same vertical scroll driver as above.
  useEffect(() => {
    const root = pinContainerRef.current
    if (!root) return

    type PanMode = "undecided" | "h" | "v"
    let mode: PanMode = "undecided"
    let startX = 0
    let startY = 0
    let lastX = 0

    const reset = () => {
      mode = "undecided"
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      reset()
      const t = e.touches[0]
      startX = lastX = t.clientX
      startY = t.clientY
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      const t = e.touches[0]
      const x = t.clientX
      const y = t.clientY
      const totalDx = x - startX
      const totalDy = y - startY

      if (mode === "undecided" && (Math.abs(totalDx) > 14 || Math.abs(totalDy) > 14)) {
        mode = Math.abs(totalDx) > Math.abs(totalDy) ? "h" : "v"
      }

      if (mode === "h") {
        e.preventDefault()
        const dx = x - lastX
        lastX = x
        window.scrollBy({ top: -dx })
      } else {
        lastX = x
      }
    }

    root.addEventListener("touchstart", onTouchStart, { passive: true })
    root.addEventListener("touchmove", onTouchMove, { passive: false })
    root.addEventListener("touchend", reset)
    root.addEventListener("touchcancel", reset)

    return () => {
      root.removeEventListener("touchstart", onTouchStart)
      root.removeEventListener("touchmove", onTouchMove)
      root.removeEventListener("touchend", reset)
      root.removeEventListener("touchcancel", reset)
    }
  }, [])

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const ctx = gsap.context(() => {
      const tween = gsap.to(".track", {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: ".pin-container",
          pin: true,
          pinType: ScrollTrigger.isTouch ? "transform" : "fixed",
          anticipatePin: ScrollTrigger.isTouch ? 1 : 0,
          scrub: 1,
          end: () => "+=" + track.scrollWidth,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.current = self.progress

            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${self.progress * 100}%`
            }

            // Collapse navbar once Hero has mostly scrolled off screen.
            // Use distance-based check (not progress / scrollable) so scrollable≤0 during layout never forces collapse.
            const scrollable = Math.max(0, track.scrollWidth - window.innerWidth)
            const viewportLeft = self.progress * scrollable

            const shouldCollapse = viewportLeft >= window.innerWidth * 0.7
            if (shouldCollapse !== collapsedRef.current) {
              collapsedRef.current = shouldCollapse
              setCollapsed(shouldCollapse)
            }

            // Active section: Info starts after Hero (100vw) + Work (1750px)
            const infoPanelLeft = window.innerWidth + 1750 // UPDATE THIS if Work panel width changes
            
            const nextSection: "work" | "info" | "play" =
              viewportLeft >= infoPanelLeft ? "info" : "work"
              
            if (nextSection !== activeSectionRef.current) {
              activeSectionRef.current = nextSection
              setActiveSection(nextSection)
            }

            // Smooth background interpolation as Info sweeps in (Seamless theme trigger)
            const totalScrollDistance = track.scrollWidth - window.innerWidth
            // Triggers exactly when Info panel is 45% into the viewport from the right edge
            const darkTriggerProgress = (infoPanelLeft - (window.innerWidth * 0.55)) / totalScrollDistance
            const lightTriggerProgress = darkTriggerProgress - 0.01 // slight buffer going back
            
            const p = self.progress

            if (p >= darkTriggerProgress) {
              if (themeRef.current !== 'dark') {
                themeRef.current = 'dark'
                setTheme('dark')
              }
            } else if (p < lightTriggerProgress) {
              if (themeRef.current !== 'light') {
                themeRef.current = 'light'
                setTheme('light')
              }
            }
          },
        },
      })

      mainScrollTrigger = tween
    })

    return () => {
      mainScrollTrigger = null
      ctx.revert()
    }
  }, [progress])

  return (
    <>
      {/* Single fixed navbar — persists across all panels */}
      <Navbar
        activeSection={activeSection}
        collapsed={collapsed}
        onItemClick={(section) => {
          if (section === "play") router.push("/play")
        }}
      />

      {/* Scroll progress bar */}
      <div
        ref={progressBarRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "2px",
          width: "0%",
          background: theme === 'dark' ? '#f4f4f4' : '#202020',
          transition: 'background 0.8s ease',
          zIndex: 9999,
          transformOrigin: "left",
        }}
      />

      {/* Horizontal scroll container */}
      <div
        ref={pinContainerRef}
        className="pin-container"
        style={{
          height: "100vh",
          overflow: "hidden",
          touchAction: "pan-y pinch-zoom",
        }}
      >
        <div
          className="track"
          ref={trackRef}
          style={{ display: "flex", height: "100vh", willChange: "transform" }}
        >
          {children}
        </div>
      </div>
    </>
  )
}
