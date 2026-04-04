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
  "Automation admins spends hours of time to rediagram a flowchart and that SUCKS"

const LOADER_BG = "#E5F1F7"
const LOADER_TEXT_COLOR = "#0092CB"

// ── Mobile content data ───────────────────────────────────────────────────

const MOBILE_DATA: CaseStudyData = {
  loaderText: LOADER_TEXT,
  title: "AI flowcharts for\nautomation admins",
  coverImg: { src: "/salesforce-thumb.png", alt: "Salesforce Automation Cover" },
  overview:
    "Salesforce admins waste hours re-diagramming complex workflows into simplified visuals just to explain build status to stakeholders before every meeting. The solution adds AI-generated flowcharts directly inside the tool, one click to create, edit, and share a browser-friendly version that stakeholders can actually read and comment on.",
  role: "Research, design and implement end-to-end platform",
  tools: "Figma, Cursor, Antigravity, Claude Code",
  textSections: [
    {
      heading:
        "Design process was constantly pressure-tested against real admin workflows. A feeds B feeds A.",
      items: [
        {
          label: "PROCESS A",
          text: "Talking to Salesforce admins to understand their collaboration pain points, map their workflow, and test whether the problem was worth solving.",
        },
        {
          label: "PROCESS B",
          text: "Conceptualizing, wireframing, and prototyping solutions, then putting them in front of admins to validate before going deeper.",
        },
      ],
    },
    {
      heading: "Raw automation to a flowchart that stakeholders can read in minutes.",
      items: [
        {
          label: "PROCESS BEFORE AI INTEGRATION",
          text: "Admins would spend hours creating flowcharts manually, often using Lucidchart or other tools so that stakeholders could actually read and comment on them.",
        },
        {
          label: "AFTER AI INTEGRATION",
          text: "Admins could now generate flowcharts in minutes, and stakeholders could read and comment on them in real time.",
        },
      ],
    },
  ],
  media: [
    {
      type: "video",
      src: "/salesforce/generate-flowchart.webm",
      caption: "One click flowchart generation with AI that took hours to create manually",
    },
    {
      type: "video",
      src: "/salesforce/edit-chart.webm",
      caption: "Once the flowchart is generated, it can be edited to add more details and annotations",
    },
    {
      type: "video",
      src: "/salesforce/share-link.webm",
      caption: "The flowchart can be shared with stakeholders to get feedback and comments",
    },
    {
      type: "img",
      src: "/salesforce/comments.webp",
      alt: "Flowchart comments",
      caption: "Getting feedback from stakeholders got easier and faster",
    },
  ],
  impactHeading: "Hours lost to Lucidchart before every meeting was now gone",
  impactBody:
    "Salesforce admins were prompted to explain build status traditionally and with the AI flowchart feature. Compared the time and number of steps spent creating a simplified version for stakeholders.",
  takeaway: "Knowing which problem to solve is harder and more important than just solving a problem.",
}

// ── Route shell ───────────────────────────────────────────────────────────

export default function SalesforceAutomationCaseStudy() {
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
          <DesktopSalesforce contentReady={contentReady} />
        )}
      </div>
    </>
  )
}

// ── Desktop layout ────────────────────────────────────────────────────────

function DesktopSalesforce({ contentReady }: { contentReady: boolean }) {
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
      <div className="pin-container" style={{ position: "fixed", inset: 0, background: "var(--light-bg)", overflow: "visible" }}>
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
              {"AI flowcharts for\nautomation admins"}
            </h1>
            <img src="/salesforce-thumb.png" alt="Salesforce Cover" className="image" style={{ width: "50vw", height: "60vh", objectFit: "cover", objectPosition: "left" }} />
          </div>

          {/* CHUNK 2: Context / Role / Tools */}
          <div style={{ display: "flex", flexDirection: "column", gap: "5vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "20vh" }}>
            <div className="anim-text">
              <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>OVERVIEW</h3>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.6, color: "var(--lm-casestudy-body)", margin: 0, fontWeight: 500 }}>
                Salesforce admins waste hours re-diagramming complex workflows into simplified visuals just to explain build status to stakeholders before every meeting. The solution adds AI-generated flowcharts directly inside the tool, one click to create, edit, and share a browser-friendly version that stakeholders can actually read and comment on.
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
          </div>

          {/* CHUNK 3: Process */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
              Design process was constantly pressure-tested against real admin workflows. A feeds B feeds A.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
              <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS A</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Talking to Salesforce admins to understand their collaboration pain points, map their workflow, and test whether the problem was worth solving.
                </p>
              </div>
              <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS B</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Conceptualizing, wireframing, and prototyping solutions, then putting them in front of admins to validate before going deeper.
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 4: Media Grid */}
          <div style={{ display: "flex", gap: "3vw", height: "auto", flexShrink: 0, alignSelf: "center" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="image">
                <video src="/salesforce/generate-flowchart.webm" autoPlay loop muted playsInline style={{ width: "65vw", height: "65vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  One click flowchart generation with AI that took hours to create manually
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", justifyContent: "center" }}>
              <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
                Raw automation to a flowchart that stakeholders can read in minutes.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
                <div className="anim-text">
                  <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS BEFORE AI INTEGRATION</h3>
                  <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                    Admins would spend hours creating flowcharts manually, often using Lucidchart or other tools so that stakeholders could actually read and comment on them.
                  </p>
                </div>
                <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                  <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>AFTER AI INTEGRATION</h3>
                  <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                    Admins could now generate flowcharts in minutes, and stakeholders could read and comment on them in real time.
                  </p>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image">
                <video src="/salesforce/edit-chart.webm" autoPlay loop muted playsInline style={{ width: "45vw", height: "40vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Once the flowchart is generated, it can be edited to add more details and annotations
                </div>
              </div>
              <div className="image">
                <video src="/salesforce/share-link.webm" autoPlay loop muted playsInline style={{ width: "45vw", height: "40vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  The flowchart can be shared with stakeholders to get feedback and comments
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="image">
                <img src="/salesforce/comments.webp" alt="Flowchart comments" style={{ width: "65vw", height: "65vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Getting feedback from stakeholders got easier and faster
                </div>
              </div>
            </div>
          </div>

          {/* CHUNK 5: Impact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15vh", width: 400, flexShrink: 0, alignSelf: "flex-start", marginTop: "15vh" }}>
            <div className="anim-text">
              <h2 style={{ fontFamily: "General Sans", fontSize: "2rem", lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", marginBottom: 24, fontWeight: 500 }}>
                Hours lost to Lucidchart before every meeting was now gone
              </h2>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body)", margin: 0 }}>
                Salesforce admins were prompted to explain build status traditionally and with the AI flowchart feature. Compared the time and number of steps spent creating a simplified version for stakeholders.
              </p>
            </div>
          </div>

          {/* CHUNK 6: Conclusion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0vh", width: 420, flexShrink: 0, alignSelf: "flex-end", marginBottom: "15vh", paddingRight: "max(3vw, 48px)" }}>
            <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TAKEAWAY/LEARNING</h3>
            <h2 className="anim-text" style={{ fontFamily: "General Sans", fontSize: "2.5rem", fontWeight: 500, lineHeight: 1.2, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", margin: 0 }}>
              Knowing which problem to solve is harder and more important than just solving a problem.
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
