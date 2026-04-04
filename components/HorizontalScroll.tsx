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
      <div ref={pinContainerRef} className="pin-container" style={{ height: "100vh", overflow: "hidden" }}>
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
