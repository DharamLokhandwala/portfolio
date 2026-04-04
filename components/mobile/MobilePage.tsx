"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import MobileNavbar from "@/components/mobile/MobileNavbar"
import MobileHero from "@/components/mobile/MobileHero"
import MobileWork from "@/components/mobile/MobileWork"
import MobileInfo from "@/components/mobile/MobileInfo"

const MOBILE_SECTION_HASHES = new Set(["mobile-work-section", "mobile-info-section"])

interface MobilePageProps {
  loaded: boolean
}

export default function MobilePage({ loaded }: MobilePageProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (!loaded || pathname !== "/") return
    const id = window.location.hash.replace(/^#/, "")
    if (!id || !MOBILE_SECTION_HASHES.has(id)) return
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 0)
    return () => window.clearTimeout(t)
  }, [loaded, pathname])

  return (
    <>
      <MobileNavbar />
      <main style={{ overflowX: "hidden" }}>
        <MobileHero revealAfterLoader={loaded} />
        <MobileWork />
        <MobileInfo />
      </main>
    </>
  )
}
