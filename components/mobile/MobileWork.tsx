"use client"
import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface Project {
  id: number
  title: string
  imgSrc?: string
  href?: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "0→1 contextual feedback platform design",
    imgSrc: "/floop-thumb.png",
    href: "/floop",
  },
  {
    id: 2,
    title: "AI integration in Salesforce Automation",
    imgSrc: "/salesforce-thumb.png",
    href: "/salesforce-automation",
  },
  {
    id: 3,
    title: "Building a CPG brand from scratch",
    imgSrc: "/saladspace-thumb.png",
    href: "/construction",
  },
  {
    id: 4,
    title: "Voice AI that improves patients' medication understanding",
    imgSrc: "/voiceai-thumb.png",
    href: "/voiceai",
  },
  {
    id: 5,
    title: "Building a software brand from scratch",
    imgSrc: "/floop-brand-thumb.svg",
    href: "/construction",
  },
]

export default function MobileWork() {
  const maskRefs = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      maskRefs.current.forEach((mask) => {
        if (!mask) return
        gsap.fromTo(
          mask,
          { scaleY: 1, transformOrigin: "top" },
          {
            scaleY: 0,
            duration: 0.7,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: mask.parentElement,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      id="mobile-work-section"
      style={{ padding: "56px 20px 72px", scrollMarginTop: 56 }}
    >
      {/* Section label */}
      <p
        style={{
          fontFamily: "Clash Grotesk",
          fontWeight: 500,
          fontSize: 11,
          color: "#9c9c9c",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          margin: "0 0 36px",
        }}
      >
        Selected Work
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 52 }}>
        {PROJECTS.map((project, i) => {
          const content = (
            <>
              <div
                style={{
                  width: "100%",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.imgSrc}
                  alt={project.title}
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {/* Reveal mask — same GPU-composited technique as desktop */}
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
                  fontSize: 17,
                  color: "#474747",
                  lineHeight: 1.35,
                  margin: "14px 0 0",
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
                style={{ textDecoration: "none", color: "inherit", display: "block" }}
              >
                {content}
              </Link>
            )
          }

          return <div key={project.id}>{content}</div>
        })}
      </div>
    </div>
  )
}
