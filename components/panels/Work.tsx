"use client"

import { useRef, useLayoutEffect, useEffect } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { mainScrollTrigger } from "@/components/HorizontalScroll"

gsap.registerPlugin(ScrollTrigger)

interface Project {
  id: number
  title: string
  left: number
  top: number
  width: number
  height: number
  bg?: string
  imgSrc?: string
  /** Case study route — omit until a page exists */
  href?: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "0→1 contextual feedback platform design",
    left: 36,
    top: 80,
    width: 350,
    height: 500,
    bg: "#d9d9d9",
    imgSrc: "/floop-thumb.png",
    href: "/floop",
  },
  {
    id: 2,
    title: "AI integration in Salesforce Automation",
    left: 450,
    top: 55,
    width: 506,
    height: 345,
    bg: "#e1e1e1",
    imgSrc: "/salesforce-thumb.png",
    href: "/salesforce-automation",
  },
  {
    id: 3,
    title: "Building a CPG brand from scratch",
    left: 1010,
    top: 95,
    width: 506,
    height: 268,
    bg: "#e1e1e1",
    imgSrc: "/saladspace-thumb.png",
    href: "/construction",
  },
  {
    id: 4,
    title: "Voice AI that improves patients' medication understanding",
    left: 450,
    top: 490,
    width: 506,
    height: 365,
    bg: "#e1e1e1",
    imgSrc: "/voiceai-thumb.png",
    href: "/voiceai",
  },
  {
    id: 5,
    title: "Building a software brand from scratch",
    left: 1010,
    top: 450,
    width: 506,
    height: 310,
    // TODO: expires in 7 days — replace with local asset
    imgSrc: "/floop-brand-thumb.svg",
    href: "/construction",
  },
]


export default function Work() {
  const maskRefs = useRef<(HTMLDivElement | null)[]>([])

  useLayoutEffect(() => {
    // Start all masks fully covering the images
    maskRefs.current.forEach((mask) => {
      gsap.set(mask, { scaleY: 1, transformOrigin: "top" })
    })
  }, [])

  // useEffect: scroll-triggered animations.
  // Runs after all useLayoutEffects (including HorizontalScroll's) so
  // mainScrollTrigger is guaranteed to be populated.
  // Uses gsap.fromTo with explicit start values — avoids GSAP reading
  // browser-normalised computed styles which break clipPath interpolation.
  // One timeline + one ScrollTrigger per card keeps things clean.
  useEffect(() => {
    if (!mainScrollTrigger) return

    const ctx = gsap.context(() => {
      // Single ScrollTrigger on the first card — fires once and staggers all reveals
      const firstWrapper = document.querySelector(".project-card")
      if (!firstWrapper) return

      maskRefs.current.forEach((mask, i) => {
        if (!mask) return
        gsap.fromTo(
          mask,
          { scaleY: 1, transformOrigin: "top" },
          {
            scaleY: 0,
            duration: 0.65,
            ease: "power3.inOut",
            delay: i * 0.15,
            scrollTrigger: {
              trigger: firstWrapper,
              containerAnimation: mainScrollTrigger!,
              start: "left 88%",
              toggleActions: "play none none none",
            },
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      style={{
        width: 1750,
        height: "100vh",
        background: "transparent",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {PROJECTS.map((project, i) => {
        const cardStyle = {
          position: "absolute" as const,
          left: project.left,
          top: project.top,
          display: "flex",
          flexDirection: "column" as const,
          gap: 20,
        }
        const cardInner = (
          <>
            {/* card image container */}
            <div
              style={{
                width: project.width,
                height: project.height,
                overflow: "hidden",
                position: "relative",
              }}
            >
              {project.imgSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.imgSrc}
                  alt={project.title}
                  className="project-card-image"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              ) : (
                <div
                  className="project-card-image"
                  style={{ width: "100%", height: "100%", background: project.bg }}
                />
              )}
              {/* Hover overlay */}
              <div className="project-card-overlay" />

              {/* Reveal mask — GPU-composited scaleY reveal, replaces expensive clipPath */}
              <div
                ref={(el) => {
                  maskRefs.current[i] = el
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "var(--light-bg)",
                  transformOrigin: "top",
                  pointerEvents: "none",
                  willChange: "transform",
                }}
              />
            </div>

            <p
              style={{
                fontFamily: "General Sans",
                fontWeight: 500,
                fontSize: 24,
                color: "#474747",
                lineHeight: 1.3,
                width: project.width,
                margin: 0,
              }}
            >
              {project.title}
            </p>
          </>
        )

        if (project.href) {
          return (
            <Link
              key={project.id}
              href={project.href}
              className="project-card"
              style={{ ...cardStyle, textDecoration: "none", color: "inherit" }}
            >
              {cardInner}
            </Link>
          )
        }

        return (
          <div key={project.id} className="project-card" style={cardStyle}>
            {cardInner}
          </div>
        )
      })}
    </div>
  )
}
