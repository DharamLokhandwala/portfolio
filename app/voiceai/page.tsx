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

const LOADER_TEXT = "40-80% of patients forget the medical instruction after leaving clinic and that SUCKS"

const LOADER_BG = "#EBF2F3"
const LOADER_TEXT_COLOR = "#007485"

// ── Mobile content data ───────────────────────────────────────────────────

const MOBILE_DATA: CaseStudyData = {
  loaderText: LOADER_TEXT,
  title: "Instructions forgotten\nafter discharge",
  coverImg: { src: "/voiceai-thumb.png", alt: "Voice AI case study cover" },
  overview:
    "Patients forget 40–80% of medical instructions immediately after discharge, and there's no way for clinicians to know. Healthwise (acquired by WebMD in 2024) brings the teach-back method home through a Voice AI that checks patient understanding in chunks; reducing readmission risk without adding load on doctors.",
  role: "Product design, UX research, prototyping, concept iteration",
  tools: "Figma, FigJam, AI note taker, ElevenLabs",
  textSections: [
    {
      heading:
        "Design process was shaped by what patients forgot and what clinicians couldn't fix in 8 minutes of instructing.",
      items: [
        {
          label: "PROCESS A FEEDS B",
          text: "Researching the gap between clinical care and at-home reality like talking to patients, understanding the teach-back method, and mapping where comprehension breaks down after discharge.",
        },
        {
          label: "PROCESS B FEEDS A",
          text: "Conceptualizing and iterating solutions that brought teach-back home. Testing with patients, discarding what added anxiety, and refining until the Voice AI approach felt natural and trustworthy.",
        },
      ],
    },
    {
      heading: "A valuable pivot",
      items: [
        {
          label: "BEFORE PIVOT",
          text: "The first instinct was gamification, a virtual buddy that made learning instructions feel like a quiz. It felt engaging on paper.",
        },
        {
          label: "AFTER PIVOT",
          text: "Testing revealed patients already carried anxiety about their condition. Adding game mechanics to medical instructions made it worse, not better. That one insight killed the concept and redirected everything toward a calmer, conversational Voice AI approach.",
        },
      ],
    },
  ],
  media: [
    {
      type: "video",
      src: "/voiceai/voiceai.webm",
      caption: "Walkthrough of how the Voice AI teachback works",
    },
    {
      type: "img",
      src: "/voiceai/speak.png",
      alt: "Voice AI speak screen",
      caption: "How correction works in the Voice AI teachback process",
    },
    {
      type: "img",
      src: "/voiceai/watching-video.png",
      alt: "Watching video interface",
      caption: "A simple interface to perform the teachback",
    },
  ],
  impactHeading:
    "Patients reported feeling less dependent on instructional pamphlets they knew they'd forget",
  impactBody:
    "In testing, patients were asked how confident they felt following instructions at home. Compared to pamphlets, the Voice AI felt like something that would still be there when they needed it. However, there were some concerns regarding the use of AI.",
  takeaway:
    "Understanding people's mental models and their emotions are important to map out in the healthcare space.",
}

// ── Route shell ───────────────────────────────────────────────────────────

export default function VoiceAICaseStudy() {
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
          <DesktopVoiceAI contentReady={contentReady} />
        )}
      </div>
    </>
  )
}

// ── Desktop layout ────────────────────────────────────────────────────────

function DesktopVoiceAI({ contentReady }: { contentReady: boolean }) {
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
            <h1 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "clamp(48px, 5vw, 84px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-6px", color: "var(--lm-heading)", whiteSpace: "pre-line", margin: 0 }}>
              {"Instructions forgotten\nafter discharge"}
            </h1>
            <img src="/voiceai-thumb.png" alt="Voice AI case study cover" className="image" style={{ width: "50vw", height: "60vh", objectFit: "cover", objectPosition: "left" }} />
          </div>

          {/* CHUNK 2: Context / Role / Tools */}
          <div style={{ display: "flex", flexDirection: "column", gap: "5vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "20vh" }}>
            <div className="anim-text">
              <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>OVERVIEW</h3>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.6, color: "var(--lm-casestudy-body)", margin: 0, fontWeight: 500 }}>
                Patients forget 40–80% of medical instructions immediately after discharge, and there&apos;s no way for clinicians to know. Healthwise (acquired by WedMD in 2024) brings the teach-back method home through a Voice AI that checks patient understanding in chunks; reducing readmission risk without adding load on doctors.
              </p>
            </div>
            <div className="anim-text" style={{ display: "flex", gap: 32 }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>ROLE</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", fontWeight: 500, margin: 0 }}>
                  Product design, UX research, prototyping, concept iteration
                </p>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TOOLS</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", fontWeight: 500, margin: 0 }}>
                  Figma, FigJam, AI note taker, ElevenLabs
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 3: Process */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
              Design process was shaped by what patients forgot and what clinicians couldn&apos;t fix in 8 minutes of instructing.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
              <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS A FEEDS B</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Researching the gap between clinical care and at-home reality like talking to patients, understanding the teach-back method, and mapping where comprehension breaks down after discharge.
                </p>
              </div>
              <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>PROCESS B FEEDS A</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Conceptualizing and iterating solutions that brought teach-back home. Testing with patients, discarding what added anxiety, and refining until the Voice AI approach felt natural and trustworthy.
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 3b: Pivot */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", justifyContent: "center", paddingTop: "10vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
              A valuable pivot
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
              <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>BEFORE PIVOT</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  The first instinct was gamification, a virtual buddy that made learning instructions feel like a quiz. It felt engaging on paper.
                </p>
              </div>
              <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>AFTER PIVOT</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  Testing revealed patients already carried anxiety about their condition. Adding game mechanics to medical instructions made it worse, not better. That one insight killed the concept and redirected everything toward a calmer, conversational Voice AI approach.
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 4: Media Grid */}
          <div style={{ display: "flex", gap: "3vw", height: "auto", flexShrink: 0, alignSelf: "center" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="image">
                <video src="/voiceai/voiceai.webm" autoPlay loop muted playsInline style={{ width: "65vw", height: "65vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Walkthrough of how the Voice AI teachback works
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image">
                <img src="/voiceai/speak.png" alt="Voice AI speak" style={{ width: "45vw", height: "40vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  How correction works in the Voice AI teachback process
                </div>
              </div>
              <div className="image">
                <img src="/voiceai/watching-video.png" alt="Watching video" style={{ width: "45vw", height: "40vh", background: "#EBF2F3", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  A simple interface to perform the teachback
                </div>
              </div>
            </div>
          </div>

          {/* CHUNK 5: Impact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15vh", width: 400, flexShrink: 0, alignSelf: "flex-start", marginTop: "15vh" }}>
            <div className="anim-text">
              <h2 style={{ fontFamily: "General Sans", fontSize: "2rem", lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", marginBottom: 24, fontWeight: 500 }}>
                Patients reported feeling less dependent on instructional pamphlets they knew they&apos;d forget
              </h2>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body)", margin: 0 }}>
                In testing, patients were asked how confident they felt following instructions at home. Compared to pamphlets, the Voice AI felt like something that would still be there when they needed it. However, there were some concerns regarding the use of AI.
              </p>
            </div>
          </div>

          {/* CHUNK 6: Conclusion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0vh", width: 450, flexShrink: 0, alignSelf: "flex-end", marginBottom: "15vh", paddingRight: "max(3vw, 48px)" }}>
            <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TAKEAWAY/LEARNING</h3>
            <h2 className="anim-text" style={{ fontFamily: "General Sans", fontSize: "2.5rem", fontWeight: 500, lineHeight: 1.2, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", margin: 0 }}>
              Understanding people&apos;s mental models and their emotions are important to map out in the healthcare space.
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
