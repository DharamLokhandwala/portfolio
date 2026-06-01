"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import styles from "./Hero.module.css"

interface HeroProps {
  /** When true (after site loader), run staggered entrance */
  revealAfterLoader?: boolean
}

const GITHUB_GREENS = ["rgba(120, 120, 120, 0.15)", "#9be9a8", "#40c463", "#30a14e", "#216e39"]

export default function Hero({ revealAfterLoader = false }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [displayText, setDisplayText] = useState("rewriting")
  const [isStruck, setIsStruck] = useState(false)
  const [commitStage, setCommitStage] = useState<"grid" | "transitioning" | "text">("grid")
  const [activeStep, setActiveStep] = useState(0)

  // 40 grid blocks (20 columns * 2 rows) matching the text length
  const gridSquares = useMemo(() => {
    return Array.from({ length: 40 }, () => ({
      level: Math.floor(Math.random() * 5),
      delay: Number((Math.random() * 0.4).toFixed(2)) // 1.5x faster delay range (0s - 0.4s)
    }))
  }, [])

  // Staggered sequential reveal step coordinator
  useEffect(() => {
    if (!revealAfterLoader) return

    let isMounted = true
    let timer: NodeJS.Timeout

    // Step 0 -> 1: Intro lines fade in immediately, wait 450ms (1.5x speed)
    timer = setTimeout(() => {
      if (!isMounted) return
      setActiveStep(1)

      // Step 1 -> 2: Commit grid pops in and morphs to text.
      // Takes 2000ms + 267ms = 2267ms. Let's transition to Step 2 after 2300ms!
      timer = setTimeout(() => {
        if (!isMounted) return
        setActiveStep(2)

        // Step 2 -> 3: Kerning line fades in and starts its loop.
        // Give the user 1500ms to appreciate the kerning snap!
        timer = setTimeout(() => {
          if (!isMounted) return
          setActiveStep(3)

          // Step 3 -> 4: Strikethrough typewriter fades in and runs.
          // The first loop takes ~2000ms. Transition to Step 4 after 2100ms!
          timer = setTimeout(() => {
            if (!isMounted) return
            setActiveStep(4)
          }, 2100)

        }, 1500)

      }, 2300)

    }, 450)

    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [revealAfterLoader])

  // GitHub contribution graph to text transition loop
  useEffect(() => {
    if (!revealAfterLoader) return

    let isMounted = true
    let stageTimeout: NodeJS.Timeout

    const runCommitSequence = () => {
      if (!isMounted) return

      setCommitStage("grid")

      stageTimeout = setTimeout(() => {
        if (!isMounted) return
        setCommitStage("transitioning")

        stageTimeout = setTimeout(() => {
          if (!isMounted) return
          setCommitStage("text")

          stageTimeout = setTimeout(() => {
            if (!isMounted) return
            runCommitSequence()
          }, 3000) // 1.5x speed (3.0s instead of 4.5s)

        }, 267) // 1.5x speed (267ms instead of 400ms)

      }, 2000) // 1.5x speed (2.0s instead of 3.0s)
    }

    // Delay starting the sequence to align with activeStep >= 1 (450ms)
    const delayStartTimeout = setTimeout(() => {
      runCommitSequence()
    }, 450)

    return () => {
      isMounted = false
      clearTimeout(delayStartTimeout)
      clearTimeout(stageTimeout)
    }
  }, [revealAfterLoader])

  // Typewriter / strikethrough animation loop
  useEffect(() => {
    if (!revealAfterLoader || activeStep < 3) return

    let isMounted = true
    const firstPhrase = "writing"
    const secondPhrase = "rewriting"

    let currentText = secondPhrase
    let isDeleting = true
    let loopCount = 0
    let struckPaused = false

    const runTypewriter = () => {
      if (!isMounted) return

      const fullText = loopCount % 2 === 0 ? firstPhrase : secondPhrase
      let delay = 40

      if (isDeleting) {
        if (!struckPaused) {
          setIsStruck(true)
          struckPaused = true
          delay = 460 // 1.5x speed (460ms instead of 700ms)
        } else if (currentText.length > 0) {
          currentText = currentText.substring(0, currentText.length - 1)
          setDisplayText(currentText)
          delay = 14 + Math.random() * 10 // 1.5x speed
        } else {
          isDeleting = false
          struckPaused = false
          setIsStruck(false)
          delay = 260 // 1.5x speed
        }
      } else {
        if (currentText.length < fullText.length) {
          currentText = fullText.substring(0, currentText.length + 1)
          setDisplayText(currentText)
          delay = 36 + Math.random() * 30 // 1.5x speed
        } else {
          isDeleting = true
          loopCount++
          delay = fullText === secondPhrase ? 3300 : 1300 // 1.5x speed (3.3s and 1.3s)
        }
      }

      setTimeout(runTypewriter, delay)
    }

    const startTimeout = setTimeout(runTypewriter, 300)

    return () => {
      isMounted = false
      clearTimeout(startTimeout)
    }
  }, [revealAfterLoader, activeStep])

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.inner}>
        <div className={styles.ecosystemMap}>
          {/* SVG Connector Layer */}
          <svg className={styles.svgOverlay} viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="0.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Path 1: Top-Left (Commit) */}
            <path
              d="M 50 50 C 31 50, 31 12, 12 12"
              className={`${styles.connectorPath} ${activeStep >= 1 ? styles.connectorVisible : ""}`}
            />
            {/* Path 2: Top-Right (Kerning) */}
            <path
              d="M 50 50 C 69 50, 69 12, 88 12"
              className={`${styles.connectorPath} ${activeStep >= 2 ? styles.connectorVisible : ""}`}
            />
            {/* Path 3: Bottom-Left (Rewrite) */}
            <path
              d="M 50 50 C 31 50, 31 88, 12 88"
              className={`${styles.connectorPath} ${activeStep >= 3 ? styles.connectorVisible : ""}`}
            />
            {/* Path 4: Bottom-Right (Research) */}
            <path
              d="M 50 50 C 69 50, 69 88, 88 88"
              className={`${styles.connectorPath} ${activeStep >= 4 ? styles.connectorVisible : ""}`}
            />
          </svg>

          {/* Center Hub inside floating wrapper */}
          <div className={`${styles.floatContainer} ${revealAfterLoader ? styles.hubVisible : ""}`}>
            <div className={styles.floatCenter}>
              <div className={styles.centerHub}>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                >
                  <source src="/videos/hero-vid.mp4" type="video/mp4" />
                  <source src="/videos/hero-vid.webm" type="video/webm" />
                </video>
              </div>
            </div>
          </div>

          {/* Quadrant 1: Top-Left (Commit Grid) inside floating wrapper */}
          <div className={`${styles.floatContainer} ${styles.topLeft} ${activeStep >= 1 ? styles.cardVisible : ""}`}>
            <div className={styles.floatTL}>
              <div className={styles.nodeCard}>
                <div className={`${styles.line} ${activeStep >= 1 ? styles.lineVisible : ""} ${styles.commitLine}`}>
                  <div className={styles.commitLineInner}>
                    <div className={`${styles.githubGrid} ${commitStage === "grid" ? styles.gridVisible : ""} ${commitStage === "transitioning" ? styles.gridFadeOut : ""} ${commitStage === "text" ? styles.gridHidden : ""}`}>
                      {gridSquares.map((sq, i) => (
                        <span
                          key={i}
                          className={styles.gridSquare}
                          style={{
                            backgroundColor: GITHUB_GREENS[sq.level],
                            animationDelay: `${sq.delay}s`
                          }}
                        />
                      ))}
                    </div>
                    <span className={`${styles.finalCommitText} ${commitStage === "text" ? styles.textVisible : ""}`}>
                      pushing the last commit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quadrant 2: Top-Right (Kerning) inside floating wrapper */}
          <div className={`${styles.floatContainer} ${styles.topRight} ${activeStep >= 2 ? styles.cardVisible : ""}`}>
            <div className={styles.floatTR}>
              <div className={styles.nodeCard}>
                <div className={`${styles.line} ${activeStep >= 2 ? styles.lineVisible : ""}`}>
                  kerning the{" "}
                  <span className={`${styles.kernedWord} ${activeStep >= 2 ? styles.kernAnimationActive : ""}`}>
                    {"headline".split("").map((char, index) => (
                      <span
                        key={index}
                        className={`${styles.char} ${char === "a" ? styles.emphasizedChar : ""}`}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quadrant 3: Bottom-Left (Rewrite) inside floating wrapper */}
          <div className={`${styles.floatContainer} ${styles.bottomLeft} ${activeStep >= 3 ? styles.cardVisible : ""}`}>
            <div className={styles.floatBL}>
              <div className={styles.nodeCard}>
                <div className={`${styles.line} ${activeStep >= 3 ? styles.lineVisible : ""}`}>
                  <span className={`${styles.rewriteContainer} ${isStruck ? styles.strikethroughActive : ""}`}>
                    <span className={styles.rewrittenText}>{displayText}</span>
                    <span className={styles.strikethroughLine} />
                    <span className={styles.cursor} />
                  </span>
                  <span> the copy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quadrant 4: Bottom-Right (Research) inside floating wrapper */}
          <div className={`${styles.floatContainer} ${styles.bottomRight} ${activeStep >= 4 ? styles.cardVisible : ""}`}>
            <div className={styles.floatBR}>
              <div className={styles.nodeCard}>
                <div className={`${styles.line} ${activeStep >= 4 ? styles.lineVisible : ""} ${styles.researchLine}`}>
                  redoing the{" "}
                  <span className={styles.researchContainer}>
                    {"research.".split("").map((char, index) => (
                      <span
                        key={index}
                        className={styles.researchChar}
                        style={{
                          animationDelay: `${0.47 + index * 0.119}s`
                        }}
                      >
                        {char}
                      </span>
                    ))}
                    <svg
                      className={`${styles.magnifyingGlass} ${activeStep >= 4 ? styles.magnifyingGlassActive : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="9" cy="9" r="5" />
                      <line x1="20" y1="20" x2="13" y2="13" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
