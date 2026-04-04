"use client"

import { useState, useCallback } from "react"
import HorizontalScroll from "@/components/HorizontalScroll"
import Hero from "@/components/panels/Hero"
import Work from "@/components/panels/Work"
import Info from "@/components/panels/Info"
import Loader from "@/components/Loader"
import MobilePage from "@/components/mobile/MobilePage"
import { useIsMobile } from "@/hooks/useIsMobile"

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const isMobile = useIsMobile()

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {!loaded && <Loader onComplete={handleLoaderComplete} />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          pointerEvents: loaded ? "auto" : "none",
        }}
      >
        {isMobile ? (
          <MobilePage loaded={loaded} />
        ) : (
          <HorizontalScroll>
            <Hero revealAfterLoader={loaded} />
            <Work />
            <Info />
          </HorizontalScroll>
        )}
      </div>
    </>
  )
}
