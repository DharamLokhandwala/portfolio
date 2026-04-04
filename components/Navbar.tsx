"use client"

import { useRef, useEffect, useLayoutEffect, useState } from "react"
import gsap from "gsap"

type Section = "work" | "info" | "play"

const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz-*_/"

function scrambleText(element: HTMLElement, targetText: string) {
  let frame = 0
  /** Higher = longer resolve (~50 ≈ ~2× slower than 25 at 60fps) */
  const durationFrames = 50
  const step = () => {
    let output = ""
    for (let i = 0; i < targetText.length; i++) {
        // Resolve randomly as it progresses, giving chaos everywhere in the string
      if (Math.random() < (frame / durationFrames) || frame >= durationFrames) {
        output += targetText[i]
      } else {
        output += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      }
    }
    if (element) element.innerText = output
    if (frame <= durationFrames) {
      frame++
      requestAnimationFrame(step)
    } else {
      if (element) element.innerText = targetText
    }
  }
  requestAnimationFrame(step)
}

interface NavbarProps {
  activeSection: Section
  collapsed: boolean
  theme?: "light" | "dark"
  onItemClick?: (section: Section) => void
}

const NAV_ITEMS: { key: Section; label: string }[] = [
  { key: "work", label: "work" },
  { key: "info", label: "info" },
  { key: "play", label: "play" },
]

const COLOR = "#7a7a7a"

function NavIcon({ section }: { section: Section }) {
  if (section === "work")
    return <div style={{ width: 16, height: 16, background: COLOR, borderRadius: "50%", flexShrink: 0 }} />
  if (section === "info")
    return <div style={{ width: 16, height: 16, background: COLOR, flexShrink: 0 }} />
  return <div style={{ width: 12, height: 12, background: COLOR, transform: "rotate(45deg)", flexShrink: 0 }} />
}

export default function Navbar({ activeSection, collapsed, onItemClick }: NavbarProps) {
  const [isHovered, setIsHovered] = useState(false)

  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])
  const hasMounted = useRef(false)

  const navContainerRef = useRef<HTMLElement>(null)
  const prevVisible = useRef<{ [key: string]: boolean }>({})

  // Entrance animation on first mount
  useLayoutEffect(() => {
    let timeouts: NodeJS.Timeout[] = []
    // Initialize previous visibility state on mount
    // Hero (collapsed=false): all three labels visible. After scroll (collapsed): icons + active/hover.
    NAV_ITEMS.forEach((item) => {
      const isActive = item.key === activeSection
      prevVisible.current[item.key] =
        !collapsed || isHovered || (collapsed && isActive)
    })

    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        opacity: 0,
        y: -10,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
      })

      // Scramble visible items on first load (Case 1)
      NAV_ITEMS.forEach((item, i) => {
        const label = labelRefs.current[i]
        const isVisible = prevVisible.current[item.key]
        if (label && isVisible) {
          timeouts.push(setTimeout(() => scrambleText(label, item.label), i * 80))
        }
      })
    }, navContainerRef)

    return () => {
      ctx.revert()
      timeouts.forEach(clearTimeout)
    }
  }, []) // Initial mount dependencies are empty; closures capture initial props

  useEffect(() => {
    // Skip first run — initial state is set by class + CSS, not GSAP
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }

    NAV_ITEMS.forEach((item, i) => {
      const label = labelRefs.current[i]
      if (!label) return
      const isActive = item.key === activeSection
      // Hero: all labels. Scrolled: icons unless hover or active section.
      const targetVisible =
        !collapsed || isHovered || (collapsed && isActive)
      const currentlyVisible = prevVisible.current[item.key] ?? targetVisible

      if (currentlyVisible && !targetVisible) {
        // Collapsing
        gsap.to(label, {
          maxWidth: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(label, { clearProps: "maxWidth,opacity" })
            label.classList.add("nav-label-collapsible")
          },
        })
      } else if (!currentlyVisible && targetVisible) {
        // Expanding (Cases 2 & 3: became active or navbar hovered)
        label.classList.remove("nav-label-collapsible")
        scrambleText(label, item.label)
        gsap.fromTo(
          label,
          { maxWidth: 0, opacity: 1 },  // Keep opacity 1 so the scramble sweeps out visibly!
          {
            maxWidth: 150,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out", // Pop out faster
            onComplete: () => { gsap.set(label, { clearProps: "maxWidth,opacity" }) },
          }
        )
      }
      
      prevVisible.current[item.key] = targetVisible
    })
  }, [isHovered, collapsed, activeSection])

  return (
    <nav
      ref={navContainerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "fixed",
        top: 13,
        left: 36,
        display: "flex",
        flexDirection: "row",
        gap: 20,
        zIndex: 100,
      }}
    >
      {NAV_ITEMS.map((item, i) => {
        const isActive = item.key === activeSection
        const labelVisible =
          !collapsed || isHovered || (collapsed && isActive)
        const initialClass = labelVisible ? "nav-label" : "nav-label nav-label-collapsible"

        return (
          <div
            key={item.key}
            className="nav-item"
            onClick={() => onItemClick?.(item.key)}
            style={{ display: "flex", gap: 5, alignItems: "center", cursor: onItemClick ? "pointer" : "default" }}
          >
            <NavIcon section={item.key} />
            <span
              ref={(el) => { labelRefs.current[i] = el }}
              className={initialClass}
              style={{
                fontFamily: "Clash Grotesk",
                fontWeight: 500,
                fontSize: 20,
                color: COLOR,
                letterSpacing: "-0.6px",
                lineHeight: 0.9,
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
          </div>
        )
      })}
    </nav>
  )
}
