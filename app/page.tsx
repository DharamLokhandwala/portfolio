"use client"

import { useState, useCallback, useLayoutEffect } from "react"
import HorizontalScroll from "@/components/HorizontalScroll"
import Hero from "@/components/panels/Hero"
import Work from "@/components/panels/Work"
import Info from "@/components/panels/Info"
import Loader from "@/components/Loader"
import MobilePage from "@/components/mobile/MobilePage"
import { useIsMobile } from "@/hooks/useIsMobile"

/** Same tab: show the intro loader only the first time user hits `/`; skip after that (e.g. returning from a case study). */
const HOME_LOADER_SEEN_KEY = "portfolio-home-loader-seen"

export default function Home() {
  const [hydrated, setHydrated] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const isMobile = useIsMobile()

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(HOME_LOADER_SEEN_KEY) === "1") {
        setLoaded(true)
      }
    } catch {
      /* private mode / quota */
    }
    setHydrated(true)
  }, [])

  const handleLoaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem(HOME_LOADER_SEEN_KEY, "1")
    } catch {
      /* ignore */
    }
    setLoaded(true)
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
          <HorizontalScroll loaded={loaded}>
            <Hero revealAfterLoader={loaded} />
            <Work />
            <Info />
          </HorizontalScroll>
        )}
      </div>
    </>
  )
}
