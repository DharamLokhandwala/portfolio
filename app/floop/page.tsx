"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Loader from "@/components/Loader"
import Navbar from "@/components/Navbar"
import { useTheme } from "@/context/ThemeContext"
import MobileCaseStudy, { type CaseStudyData } from "@/components/mobile/MobileCaseStudy"
import { useIsMobile } from "@/hooks/useIsMobile"

gsap.registerPlugin(ScrollTrigger)

const LOADER_TEXT =
  "Explaining context is 60% of the time spent on feedback and that SUCKS"

const LOADER_BG = "#D3DBF2"
const LOADER_TEXT_COLOR = "#070862"

// ── Mobile content data ───────────────────────────────────────────────────

const MOBILE_DATA: CaseStudyData = {
  loaderText: LOADER_TEXT,
  title: "Making feedback\nmore contextual",
  coverImg: { src: "/floop/floop-cover.svg", alt: "Floop Cover" },
  overview:
    "Giving feedback on live websites sucks. It's a mess of screenshots, long messages, and endless Loom recordings. Floop fixes this by letting you annotate feedback directly on any live site. Stop explaining context and start flooping clear and quality feedback.",
  role: "Research, design and implement end-to-end platform",
  tools: "Figma, Cursor, Antigravity, Claude Code",
  textSections: [
    {
      heading: "Design process was iterative looping between processes A and B",
      items: [
        {
          label: "PROCESS A",
          text: "Testing assumptions (research the ICPs, journey, needs, etc) and conceptualizing solutions.",
        },
        {
          label: "PROCESS B",
          text: "Building and iterating MVP with qualitative and quantitative data from testing.",
        },
      ],
    },
  ],
  media: [
    {
      type: "img",
      src: "/floop/dashboard.png",
      alt: "Dashboard",
      caption: "Creating a floop link to give feedback to a live website",
    },
    {
      type: "video",
      src: "/floop/floop-sr.webm",
      caption: "Flooping feedback on live websites",
    },
    {
      type: "img",
      src: "/floop/give-feedback-modal.png",
      alt: "Give feedback modal",
      caption: "Creating a floop link to request feedback to a live website",
    },
    {
      type: "img",
      src: "/floop/share-floop.png",
      alt: "Share floop",
      caption: "Sharing feedback to others",
    },
  ],
  impactHeading: "Time to contextualize feedback insanely plummeted",
  impactBody:
    "15 designers were prompted to give feedback on portfolios traditionally and 15 with floop. Compared the time and numbers of words spent to explain the context.",
  takeaway:
    "Pivots have a general bad impression, but they prove that you are not married to the solution but to the problem itself.",
}

// ── Route shell ───────────────────────────────────────────────────────────

export default function FloopCaseStudy() {
  const isMobile = useIsMobile()
  const [contentReady, setContentReady] = useState(false)

  const handleLoaderComplete = useCallback(() => {
    setContentReady(true)
  }, [])

  return (
    <>
      {!contentReady && (
        <Loader
          text={LOADER_TEXT}
          backgroundColor={LOADER_BG}
          textColor={LOADER_TEXT_COLOR}
          onComplete={handleLoaderComplete}
        />
      )}
      <div
        style={{
          opacity: contentReady ? 1 : 0,
          pointerEvents: contentReady ? "auto" : "none",
        }}
      >
        {isMobile ? (
          <MobileCaseStudy data={MOBILE_DATA} contentReady={contentReady} />
        ) : (
          <DesktopFloop contentReady={contentReady} />
        )}
      </div>
    </>
  )
}

// ── Desktop layout ────────────────────────────────────────────────────────

function DesktopFloop({ contentReady }: { contentReady: boolean }) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTheme("light")
  }, [setTheme])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router])

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault()
        window.scrollBy({ top: e.deltaX })
      }
    }
    window.addEventListener("wheel", handleWheel, { passive: false })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [])

  useLayoutEffect(() => {
    if (!contentReady) return

    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return

      const scrollDistance = () =>
        Math.max(0, (trackRef.current?.scrollWidth ?? 0) - window.innerWidth)

      const tween = gsap.to(".track", {
        x: () => -scrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: ".pin-container",
          pin: true,
          scrub: 1,
          end: () => "+=" + scrollDistance(),
          invalidateOnRefresh: true,
        },
      })

      gsap.utils.toArray(".anim-text").forEach((el: any) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 85%" },
        })
      })

      gsap.utils.toArray(".image").forEach((el: any) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 85%" },
        })
      })
    })

    return () => ctx.revert()
  }, [contentReady])

  useEffect(() => {
    if (!contentReady) return
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener("load", refresh)
    window.addEventListener("resize", refresh)
    const id = requestAnimationFrame(refresh)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener("load", refresh)
      window.removeEventListener("resize", refresh)
    }
  }, [contentReady])

  return (
    <>
      <div className="pin-container" style={{ position: "fixed", inset: 0, background: "var(--light-bg)" }}>
        <div
          className="track"
          ref={trackRef}
          style={{
            display: "flex",
            width: "max-content",
            minWidth: "min-content",
            height: "100vh",
            alignItems: "center",
            paddingLeft: "max(3vw, 48px)",
            paddingRight: 0,
            gap: "10vw",
            boxSizing: "border-box",
          }}
        >
          {/* CHUNK 1: Title + Main Image */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2vh", flexShrink: 0, alignSelf: "flex-start", paddingTop: "12vh" }}>
            <h1 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "clamp(48px, 5vw, 84px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-2px", color: "var(--lm-heading)", whiteSpace: "pre-line", margin: 0 }}>
              {"Making feedback\nmore contextual"}
            </h1>
            <img src="/floop/floop-cover.svg" alt="Floop Cover" className="image" style={{ width: "50vw", height: "60vh", objectFit: "cover", objectPosition: "left" }} />
          </div>

          {/* CHUNK 2: Context / Role / Tools + Image */}
          <div style={{ display: "flex", flexDirection: "column", gap: "5vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "20vh" }}>
            <div className="anim-text">
              <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>OVERVIEW</h3>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.6, color: "var(--lm-casestudy-body)", margin: 0, fontWeight: 500 }}>
                Giving feedback on live websites sucks. It&apos;s a mess of screenshots, long messages, and endless Loom recordings. Floop fixes this by letting you annotate feedback directly on any live site. Stop explaining context and start flooping clear and quality feedback.
              </p>
            </div>
            <div className="anim-text" style={{ display: "flex", gap: 32 }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>ROLE</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", fontWeight: 500, margin: 0 }}>
                  Research, design and implement end-to-end platform
                </p>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TOOLS</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", fontWeight: 500, margin: 0 }}>
                  Figma, Cursor, Antigravity, Claude Code
                </p>
              </div>
            </div>
            <img src="/floop/floop-cover-2.svg" alt="Floop Cover 2" className="image" style={{ width: "100%", height: 320, objectFit: "cover", objectPosition: "right" }} />
          </div>

          {/* CHUNK 3: Process */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
              Design process was iterative looping between processes A and B
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
              <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS A</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Testing assumptions (research the ICPs, journey, needs, etc) and conceptualizing solutions.
                </p>
              </div>
              <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS B</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Building and iterating MVP with qualitative and quantitative data from testing.
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 4: Wireframe Grid */}
          <div style={{ display: "flex", gap: "3vw", height: "auto", flexShrink: 0, alignSelf: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image">
                <img src="/floop/dashboard.png" alt="Dashboard" style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Creating a floop link to give feedback to a live website
                </div>
              </div>
              <div className="image">
                <img src="/floop/give-feedback-modal.png" alt="Give feedback modal" style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Creating a floop link to request feedback to a live website
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="image">
                <video src="/floop/floop-sr.webm" autoPlay loop muted playsInline style={{ width: "65vw", height: "65vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Flooping feedback on live websites
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image">
                <img src="/floop/share-floop.png" alt="Share floop" style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Sharing feedback to others
                </div>
              </div>
              <div className="image">
                <video autoPlay loop muted playsInline style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Minimaps
                </div>
              </div>
            </div>
          </div>

          {/* CHUNK 5: Impact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15vh", width: 400, flexShrink: 0, alignSelf: "flex-start", marginTop: "15vh" }}>
            <div className="anim-text">
              <h2 style={{ fontFamily: "General Sans", fontSize: "2rem", lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", marginBottom: 24, fontWeight: 500 }}>
                Time to contextualize feedback insanely plummeted
              </h2>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body)", margin: 0 }}>
                15 designers were prompted to give feedback on portfolios traditionally and 15 with floop. Compared the time and numbers of words spent to explain the context.
              </p>
            </div>
          </div>

          {/* CHUNK 6: Conclusion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0vh", width: 420, flexShrink: 0, alignSelf: "flex-end", marginBottom: "15vh", paddingRight: "max(3vw, 48px)" }}>
            <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TAKEAWAY/LEARNING</h3>
            <h2 className="anim-text" style={{ fontFamily: "General Sans", fontSize: "2.5rem", fontWeight: 500, lineHeight: 1.2, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", margin: 0 }}>
              Pivots have a general bad impression, but they prove that you are not married to the solution but to the problem itself.
            </h2>
          </div>
        </div>
      </div>

      <Navbar
        activeSection="play"
        collapsed={false}
        onItemClick={(section) => {
          if (section !== "play") router.push("/")
        }}
      />
    </>
  )
}
