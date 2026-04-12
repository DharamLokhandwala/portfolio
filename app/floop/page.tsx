"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Loader from "@/components/Loader"
import Navbar from "@/components/Navbar"
import { useTheme } from "@/context/ThemeContext"
import MobileCaseStudy, { type CaseStudyData, type NarrativeBlock } from "@/components/mobile/MobileCaseStudy"
import { useIsMobile } from "@/hooks/useIsMobile"

gsap.registerPlugin(ScrollTrigger)

const LOADER_TEXT =
  "Feedback is 60% context and that's a problem"

const LOADER_BG = "#D3DBF2"
const LOADER_TEXT_COLOR = "#070862"

// ── Mobile content data ───────────────────────────────────────────────────

const MOBILE_DATA: CaseStudyData = {
  loaderText: LOADER_TEXT,
  title: "Making feedback\nmore contextual",
  coverImg: { src: "/floop/floop-cover.svg", alt: "Floop Cover" },
  overview:
    "Giving feedback on live websites sucks. It's a mess of screenshots, long messages, and endless Loom recordings. Floop fixes this by letting you annotate feedback directly on any live site. Stop explaining context and start flooping clear and quality feedback.",
  role: "Team of one: Research, design and implement end-to-end platform",
  tools: "Figma, FigJam, Lovable (MVP), Cursor, Antigravity, Claude Code",
  coverSecondaryImg: { src: "/floop/floop-cover-2.svg", alt: "Floop product collage" },
  textSections: [],
  media: [],
  narrative: [
    {
      type: "text",
      section: {
        heading: "Talked to 25+ designers. Context problem everywhere.",
        items: [
          {
            label: "WHAT REVIEWERS DEAL WITH",
            text: "Screenshot. Crop. Annotate. Paste into a shared doc. Write a paragraph explaining which section of which page you're talking about. ~30 minutes and 3-4 tools just to say what you could point at in 2 seconds on a call.",
          },
          {
            label: "WHAT REVIEWEES DEAL WITH",
            text: "A shared doc full of cropped screenshots you have to match back to the actual page. Or a Loom recording that seems great — until you have to scrub through it, take notes on timestamps, and when you reply, you're back to explaining context all over again.",
          },
        ],
      },
    },
    {
      type: "media",
      items: [
        {
          type: "img",
          src: "/floop/problem-context.png",
          alt: "Ways people explain feedback context",
          caption: "Different ways people explain context for feedback.",
        },
      ],
    },
    {
      type: "text",
      section: {
        heading: "Built an early prototype with Lovable and tested with 15 designers.",
        items: [
          {
            label: "INTERACTION ITERATION",
            text: "While giving feedback, clicking does two things: browsing and commenting. Toggle button was too much friction. Ctrl toggle meant pressing Ctrl again after every comment. Ctrl hold-to-comment solved it.",
          },
          {
            label: "MENTAL MODEL ITERATION",
            text: "V1 assumed you're either a reviewer or a reviewee. Turns out everyone wants to be both.",
          },
        ],
      },
    },
    {
      type: "media",
      items: [
        {
          type: "video",
          src: "/play/comment-mode.webm",
          caption: "Micro-animation to show the comment mode.",
        },
        {
          type: "img",
          src: "/floop/old-dashboard.png",
          alt: "Earlier dashboard",
          caption: "Old dashboard with comments without contexts.",
        },
      ],
    },
    {
      type: "text",
      section: {
        heading: "Shipped core flows with Cursor, Claude Code and Antigravity.",
        items: [
          {
            label: "PRODUCT",
            text: "Give feedback, request feedback, share loops, and annotate live sites — shipped iteratively with the same research participants.",
          },
        ],
      },
    },
    {
      type: "media",
      items: [
        {
          type: "video",
          src: "/floop/floop-sr.webm",
          caption: "Flooping feedback on live websites",
        },
        {
          type: "img",
          src: "/floop/dashboard.png",
          alt: "Dashboard",
          caption: "Creating a floop link to give feedback to a live website",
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
    },
  ] satisfies NarrativeBlock[],
  impactHeading: "Feedback time dropped from 30 minutes to 10 minutes.",
  impactBody:
    "30 designers, same task: give feedback on a portfolio. Half did it their normal way. Half used floop.",
  impactComparison: {
    traditionalHeadline: "30 min",
    traditionalSub: "3–4 tools · paragraphs of context",
    floopHeadline: "10–15 min",
    floopSub: "1 tool · feedback pinned where it belongs",
  },
  impactStats: [
    { value: "50+", rest: " early users, all organic" },
    { value: "24", rest: " active beta testers" },
    { value: "$2,500", rest: " IU scholarship" },
    { value: "$0", rest: " spent on marketing" },
  ],
  takeawayLabel: "WHAT I'D DO DIFFERENTLY",
  takeaway:
    "Next time, I'd find a developer I trust and build together. AI tools gave me control over every small decision, but a trusted dev partner plus AI would mean speed, quality, and someone to challenge my technical choices.",
}

// ── Route shell ───────────────────────────────────────────────────────────

export default function FloopCaseStudy() {
  const isMobile = useIsMobile(1024)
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
          // Match HorizontalScroll: full track scrollWidth avoids pin ending before progress reaches 1
          // when layout / scrollWidth updates (long case studies + media).
          end: () => "+=" + (trackRef.current?.scrollWidth ?? 0),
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

  useEffect(() => {
    if (!contentReady || !trackRef.current) return
    const el = trackRef.current
    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [contentReady])

  return (
    <>
      <div className="pin-container" style={{ position: "fixed", inset: 0, background: "var(--light-bg)", overflow: "visible" }}>
        <div
          className="track"
          ref={trackRef}
          style={{
            display: "inline-flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            width: "max-content",
            minWidth: "max-content",
            height: "100vh",
            alignItems: "center",
            paddingLeft: "max(3vw, 48px)",
            paddingRight: "max(3vw, 48px)",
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
                  Team of one: Research, design and implement end-to-end platform
                </p>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>TOOLS</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", fontWeight: 500, margin: 0 }}>
                Figma, FigJam, Lovable (MVP), Cursor, Antigravity, Claude Code
                </p>
              </div>
            </div>
            <img src="/floop/floop-cover-2.svg" alt="Floop Cover 2" className="image" style={{ width: "100%", height: 320, objectFit: "cover", objectPosition: "right" }} />
          </div>

          {/* CHUNK 3: Process */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
              Talked to 25+ designers. Context problem everywhere.
            </h2>
              
            <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
              <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>WHAT REVIEWERS DEAL WITH:</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                Screenshot. Crop. Annotate. Paste into a shared doc. Write a paragraph explaining which section of which page you're talking about. ~30 minutes and 3-4 tools just to say what you could point at in 2 seconds on a call.
                </p>
              </div>
              <div className="anim-text" style={{ paddingLeft: "3vw" }}>
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>WHAT REVIEWEES DEAL WITH:
                </h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                A shared doc full of cropped screenshots you have to match back to the actual page. Or a Loom recording that seems great — until you have to scrub through it, take notes on timestamps, and when you reply, you're back to explaining context all over again.
                </p>
              </div>
            </div>
          </div>

          {/* CHUNK 4: Problem Context */}
          <div style={{ display: "flex", gap: "3vw", height: "auto", width:"auto", flexShrink: 0, alignSelf: "center" }}>
            <div className="image" style={{ maxWidth: "45vw", width: "fit-content" }}>
                <img src="/floop/problem-context.png" alt="Dashboard" style={{ maxWidth: "100%", width: "auto", height: "auto", display: "block" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Different ways people explain context for feedback.
                </div>
            </div>
          </div>
          {/* CHUNK 5: Solution */} 
          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
            Built an early prototype with Lovable and tested with 15 designers.
            </h2>
            
            <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>INTERACTION ITERATION:</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  While giving feedback, clicking does two things: browsing and commenting. Toggle button was too much friction. Ctrl toggle meant pressing Ctrl again after every comment. Ctrl hold-to-comment solved it.
                </p>
            </div>

            <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>MENTAL MODEL ITERATION:</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  V1 assumed you're either a reviewer or a reviewee. Turns out everyone wants to be both.
                </p>
            </div>

          </div>

          <div style={{ display: "flex", gap: "3vw", height: "auto", flexShrink: 0, alignSelf: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image" style={{ width: "45vw", maxWidth: "100%" }}>
                  <video
                    src="/play/comment-mode.webm"
                    autoPlay
                    loop
                    muted
                    playsInline
                  style={{ width: "100%", height: "40vh", display: "block", background: "#eef2fb", objectFit: "cover" }}
                />
                <div
                  className="anim-text"
                  style={{
                    marginTop: "1vh",
                    width: "100%",
                    boxSizing: "border-box",
                    fontFamily: "General Sans",
                    fontSize: "0.8rem",
                    color: "var(--lm-caption-heading)",
                  }}
                >
                  Micro-animation to show the comment mode.
                </div>
              </div>
              
              <div className="image" style={{ width: "45vw", maxWidth: "100%" }}>
                  <img
                    src="/floop/old-dashboard.png"
                    alt="Old dashboard"
                  style={{ width: "100%", height: "40vh", display: "block", background: "#eef2fb", objectFit: "cover" }}
                />
                <div
                  className="anim-text"
                  style={{
                    marginTop: "1vh",
                    width: "100%",
                    boxSizing: "border-box",
                    fontFamily: "General Sans",
                    fontSize: "0.8rem",
                    color: "var(--lm-caption-heading)",
                  }}
                >
                  Old dashboard with comments without contexts.
                </div>
              </div>
            </div>
                        
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8vh", width: 420, flexShrink: 0, alignSelf: "flex-start", paddingTop: "25vh" }}>
            <h2 className="anim-text" style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)", margin: 0 }}>
            Shipped core flows with Cursor, Claude Code and Antigravity.
            </h2>
            
            {/* <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>INTERACTION ITERATION:</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  While giving feedback, clicking does two things: browsing and commenting. Toggle button was too much friction. Ctrl toggle meant pressing Ctrl again after every comment. Ctrl hold-to-comment solved it.
                </p>
            </div>

            <div className="anim-text">
                <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>MENTAL MODEL ITERATION:</h3>
                <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)", margin: 0, fontWeight: 500 }}>
                  V1 assumed you're either a reviewer or a reviewee. Turns out everyone wants to be both.
                </p>
            </div> */}

          </div>

          {/* CHUNK 6: Wireframe Grid */}
          <div style={{ display: "flex", gap: "3vw", height: "auto", flexShrink: 0, alignSelf: "center" }}>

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
            
            <div style={{ display: "flex", flexDirection: "column", gap: "2vw" }}>
              <div className="image">
                <img src="/floop/share-floop.png" alt="Share floop" style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Sharing feedback to others
                </div>
              </div>
              <div className="image">
                <video src="/play/element-selector.webm" autoPlay loop muted playsInline style={{ width: "45vw", height: "40vh", background: "#eef2fb", objectFit: "cover" }} />
                <div className="anim-text" style={{ marginTop: "1vh", fontFamily: "General Sans", fontSize: "0.8rem", color: "var(--lm-caption-heading)" }}>
                  Visual cue to know which element is selected
                </div>
              </div>
            </div>
          </div>

          {/* CHUNK 5: Impact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15vh", width: 400, flexShrink: 0, alignSelf: "flex-start", marginTop: "15vh" }}>
            <div className="anim-text">
              <h2 style={{ fontFamily: "General Sans", fontSize: "2rem", lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", marginBottom: 24, fontWeight: 500 }}>
                Feedback time dropped from 30 minutes to 10 minutes.
              </h2>
              <p style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.5, color: "var(--lm-casestudy-body)", margin: 0 }}>
                30 designers, same task: give feedback on a portfolio. Half did it their normal way. Half used floop.
              </p>

              <div
                style={{
                  marginTop: 36,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0,
                    borderRadius: 2,
                    overflow: "hidden",
                    border: "1px solid rgba(32, 32, 32, 0.08)",
                  }}
                >
                  <div
                    style={{
                      padding: "18px 16px 18px 18px",
                      borderLeft: "4px solid rgba(32, 32, 32, 0.2)",
                      background: "rgba(32, 32, 32, 0.03)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Clash Grotesk",
                        fontSize: "0.65rem",
                        letterSpacing: 1.2,
                        color: "var(--lm-caption-heading)",
                        marginBottom: 10,
                        fontWeight: 500,
                      }}
                    >
                      TRADITIONAL
                    </div>
                    <div
                      style={{
                        fontFamily: "General Sans",
                        fontSize: "clamp(1.5rem, 4vw, 1.85rem)",
                        lineHeight: 1.05,
                        color: "var(--lm-casestudy-body)",
                        marginBottom: 8,
                        fontWeight: 500,
                      }}
                    >
                      30 min
                    </div>
                    <p
                      style={{
                        fontFamily: "General Sans",
                        fontSize: "0.9rem",
                        lineHeight: 1.45,
                        color: "var(--lm-casestudy-body-light)",
                        margin: 0,
                        fontWeight: 500,
                      }}
                    >
                      3–4 tools · paragraphs of context
                    </p>
                  </div>
                  <div
                    style={{
                      height: 1,
                      background: "linear-gradient(90deg, transparent, rgba(32, 32, 32, 0.08), transparent)",
                    }}
                  />
                  <div
                    style={{
                      padding: "18px 16px 18px 18px",
                      borderLeft: "4px solid #070862",
                      background: "rgba(7, 8, 98, 0.06)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Clash Grotesk",
                        fontSize: "0.65rem",
                        letterSpacing: 1.2,
                        color: "var(--lm-caption-heading)",
                        marginBottom: 10,
                        fontWeight: 500,
                      }}
                    >
                      FLOOP
                    </div>
                    <div
                      style={{
                        fontFamily: "Clash Grotesk",
                        fontSize: "clamp(1.5rem, 4vw, 1.85rem)",
                        lineHeight: 1.05,
                        color: "var(--lm-heading)",
                        marginBottom: 8,
                        fontWeight: 500,
                      }}
                    >
                      10–15 min
                    </div>
                    <p
                      style={{
                        fontFamily: "Clash Grotesk",
                        fontSize: "0.9rem",
                        lineHeight: 1.45,
                        color: "var(--lm-casestudy-body-light)",
                        margin: 0,
                        fontWeight: 500,
                      }}
                    >
                      1 tool · feedback pinned where it belongs
                    </p>
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "Clash Grotesk",
                      fontSize: "0.8rem",
                      letterSpacing: 1,
                      color: "var(--lm-caption-heading)",
                      marginBottom: 14,
                      fontWeight: 500,
                    }}
                  >
                    STATS
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    {[
                      { n: "50+", rest: " early users, all organic" },
                      { n: "24", rest: " active beta testers" },
                      { n: "$2,500", rest: " IU scholarship" },
                      { n: "$0", rest: " spent on marketing" },
                    ].map((row) => (
                      <li
                        key={row.n + row.rest}
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "baseline",
                          gap: "0.35em",
                          fontFamily: "General Sans",
                          fontSize: "0.95rem",
                          lineHeight: 1.4,
                          color: "var(--lm-casestudy-body)",
                          fontWeight: 500,
                        }}
                      >
                        <span style={{ fontFamily: "Clash Grotesk", fontSize: "1.15rem", color: "var(--lm-heading)", fontWeight: 400 }}>{row.n}</span>
                        <span style={{ color: "var(--lm-casestudy-body-light)" }}>{row.rest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CHUNK 6: Conclusion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0vh", width: 420, flexShrink: 0, alignSelf: "flex-end", marginBottom: "15vh" }}>
            <h3 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)", marginBottom: 6, fontWeight: 500 }}>WHAT I'D DO DIFFERENTLY</h3>
            <h2 className="anim-text" style={{ fontFamily: "General Sans", fontSize: "1.5rem", fontWeight: 500, lineHeight: 1.5, letterSpacing: "-1px", color: "var(--lm-casestudy-body)", margin: 0 }}>
              Next time, I'd find a developer I trust and build together. AI tools gave me control over every small decision, but a trusted dev partner plus AI would mean speed, quality, and someone to challenge my technical choices.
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
