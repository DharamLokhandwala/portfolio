"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import Navbar from "@/components/Navbar"
import { useTheme } from "@/context/ThemeContext"

export default function DesignSystem() {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [colors, setColors] = useState<Record<string, string>>({})

  useEffect(() => {
    setTheme('light')
  }, [setTheme])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router])

  // Dynamically extract CSS variables from the DOM to display them
  useEffect(() => {
    const extract = (vars: string[]) => {
      // Setup a proxy div to natively evaluate the variables exactly as the CSSOM would
      const proxy = document.createElement("div")
      document.body.appendChild(proxy)
      
      const res: Record<string, string> = {}
      vars.forEach(v => {
        proxy.style.backgroundColor = `var(${v})`
        const val = window.getComputedStyle(proxy).backgroundColor
        
        // Convert rgb() back to a readable Hex equivalent (or just show the rgb if preferred)
        res[v] = val !== "rgba(0, 0, 0, 0)" && val !== "transparent" ? val : "Not Defined"
      })
      
      document.body.removeChild(proxy)
      return res
    }
    
    // Polling loop to handle async Webpack/Next.css chunk loading
    let attempts = 0;
    const interval = setInterval(() => {
      const extracted = extract([
        '--light-bg', '--dark-bg', '--lm-heading', '--lm-heading2', 
        '--dm-heading', '--dm-heading2', '--dm-sub', '--lm-navbar-content',
        '--lm-casestudy-body-light', '--lm-casestudy-body', '--lm-caption-heading'
      ])
      
      setColors(extracted)
      
      // Clear once variables drop in, or time out after 1.5s
      if (extracted['--lm-casestudy-body'] !== "Not Defined" || attempts > 15) {
        clearInterval(interval)
      }
      attempts++
    }, 100)

    return () => clearInterval(interval)
  }, [])

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".anim-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out"
      })
    })
    return () => ctx.revert()
  }, [])

  const colorTokens = [
    { label: "Light Background", var: "--light-bg" },
    { label: "Dark Background", var: "--dark-bg" },
    { label: "LM Primary Title", var: "--lm-heading" },
    { label: "LM Sub Title", var: "--lm-heading2" },
    { label: "LM Case Study Body", var: "--lm-casestudy-body" },
    { label: "LM Case Study Sub", var: "--lm-casestudy-body-light" },
    { label: "LM Caption Headings", var: "--lm-caption-heading" },
    { label: "DM Primary Title", var: "--dm-heading" },
    { label: "DM Sub Title", var: "--dm-heading2" },
    { label: "DM Subtext", var: "--dm-sub" }
  ]

  return (
    <>
      <div style={{ minHeight: "100vh", background: "var(--light-bg)", padding: "15vh 10vw", overflowX: "hidden" }}>
        
        <div style={{ maxWidth: 1200, margin: "0 auto", paddingBottom: "10vh" }}>
          
          {/* Header */}
          <div className="anim-item" style={{ marginBottom: "12vh" }}>
            <h1 style={{ fontFamily: "Sentient", fontSize: "clamp(48px, 5vw, 84px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-2px", color: "var(--lm-heading)", margin: 0 }}>
              Design System.
            </h1>
            <p style={{ fontFamily: "General Sans", fontSize: "1rem", color: "var(--lm-heading2)", marginTop: "3vh", maxWidth: 500, lineHeight: 1.6 }}>
              A dynamic living reference for global tokens, typography scales, and structural primitive colors mapped across the portfolio architecture. It physically reads your CSS Variables live from the DOM directly on load.
            </p>
          </div>

          {/* Typography Scale Section */}
          <section className="anim-item" style={{ marginBottom: "15vh" }}>
             <h2 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "#888", marginBottom: "6vh" }}>TYPOGRAPHY SCALE</h2>
             <div style={{ display: "flex", flexDirection: "column", gap: "6vh" }}>
                
                {/* Sentient Display */}
                <div style={{ borderBottom: "1px solid #eaeaea", paddingBottom: "5vh" }}>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", marginBottom: 20 }}>SENTIENT / DISPLAY / CLAMP ALGORITHM FLUID</div>
                  <div style={{ fontFamily: "Sentient", fontSize: "clamp(48px, 5vw, 84px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-2px", color: "var(--lm-heading)" }}>
                    Agile foxes jump quickly.
                  </div>
                </div>

                {/* Sentient Large Section Headings */}
                <div style={{ borderBottom: "1px solid #eaeaea", paddingBottom: "5vh" }}>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", marginBottom: 20 }}>SENTIENT / CORE HEADING / 2.5REM (40PX)</div>
                  <div style={{ fontFamily: "Sentient", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-1px", color: "var(--lm-heading)" }}>
                    Agile foxes jump quickly.
                  </div>
                </div>

                {/* General Sans Core Body */}
                <div style={{ borderBottom: "1px solid #eaeaea", paddingBottom: "5vh" }}>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", marginBottom: 20 }}>GENERAL SANS / CORE PARAGRAPH / 1REM (16PX)</div>
                  <div style={{ fontFamily: "General Sans", fontSize: "1rem", lineHeight: 1.6, color: "var(--lm-casestudy-body)" }}>
                    Giving feedback within so other tools. This means the user&apos;s focus is fully present on their endless tools, context is less likely than context collapse, and there is no set workflow. User is going into 50% squinting to remember what you are talking about. Highly inefficient.
                  </div>
                </div>

                 {/* General Sans Sub Info */}
                 <div style={{ borderBottom: "1px solid #eaeaea", paddingBottom: "5vh" }}>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", marginBottom: 20 }}>GENERAL SANS / SUBTEXT BLOCK / 0.875REM (14PX)</div>
                  <div style={{ fontFamily: "General Sans", fontSize: "0.875rem", lineHeight: 1.5, color: "var(--lm-casestudy-body-light)" }}>
                    Discovery, strategy, & product design. 0 to 1 product in 5 months timeline.
                  </div>
                </div>

                {/* Clash Grotesk Nav & Captions */}
                <div>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", marginBottom: 20 }}>CLASH GROTESK / CAPTIONS / 0.8REM (13PX)</div>
                  <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "var(--lm-caption-heading)" }}>
                    THE CONTEXT / ROLE / TOOLS
                  </div>
                </div>

             </div>
          </section>

          {/* Active Colors Section */}
          <section className="anim-item">
            <h2 style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", letterSpacing: 1, color: "#888", marginBottom: "6vh" }}>COLOR PALETTE TOKENS (LIVE DOM EXTRACTION)</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "3vw" }}>
              {colorTokens.map(token => (
                <div key={token.var} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {/* Dynamic Inline Swatch */}
                  <div style={{ 
                    height: 120, 
                    borderRadius: 12, 
                    background: `var(${token.var})`,
                    border: token.var.includes('bg') || token.var.includes('f9') ? "1px solid #e0e0e0" : "none"
                  }} />
                  <div>
                    <div style={{ fontFamily: "General Sans", fontSize: "1rem", fontWeight: 500, color: "var(--lm-heading)", marginBottom: 8 }}>{token.label}</div>
                    <div style={{ fontFamily: "Clash Grotesk", fontSize: "0.8rem", color: "#888", display: "flex", justifyContent: "space-between" }}>
                      <span>{token.var}</span>
                      <span style={{ textTransform: "uppercase" }}>{colors[token.var] || "Loading..."}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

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
