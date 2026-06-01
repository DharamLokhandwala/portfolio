"use client"

import { useState, useLayoutEffect } from "react"
import HorizontalScroll from "@/components/HorizontalScroll"
import Hero from "@/components/panels/Hero"
import Work from "@/components/panels/Work"
import Info from "@/components/panels/Info"
import MobilePage from "@/components/mobile/MobilePage"
import { useIsMobile } from "@/hooks/useIsMobile"

export default function Home() {
  const [hydrated, setHydrated] = useState(false)
  const isMobile = useIsMobile()

  useLayoutEffect(() => {
    setHydrated(true)
  }, [])

  if (!hydrated) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#101010",
          zIndex: 9999,
        }}
        aria-hidden
      />
    )
  }

  return (
    <>
      <div
        style={{
          opacity: 1,
          pointerEvents: "auto",
        }}
      >
        {isMobile ? (
          <MobilePage loaded={true} />
        ) : (
          <HorizontalScroll loaded={true}>
            <Hero revealAfterLoader={true} />
            <Work />
            <Info />
          </HorizontalScroll>
        )}
      </div>
    </>
  )
}
