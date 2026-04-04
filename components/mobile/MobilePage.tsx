"use client"
import MobileNavbar from "@/components/mobile/MobileNavbar"
import MobileHero from "@/components/mobile/MobileHero"
import MobileWork from "@/components/mobile/MobileWork"
import MobileInfo from "@/components/mobile/MobileInfo"

interface MobilePageProps {
  loaded: boolean
}

export default function MobilePage({ loaded }: MobilePageProps) {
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
