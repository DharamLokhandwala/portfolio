import type { Metadata } from "next"

/** Edit SEO for /floop — case study: contextual feedback platform */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/floop"

export const metadata: Metadata = {
  title: "Floop — contextual feedback on live sites | dharamlokhandwala.work",
  description:
    "Case study: designing floop, a 0→1 platform for contextual feedback on live websites—annotations, clarity for stakeholders, and less time lost explaining context.",
  keywords: [
    "floop",
    "contextual feedback",
    "website annotations",
    "product design case study",
    "B2B SaaS",
    "designer who codes",
    "Dharam Lokhandwala",
    "live site feedback",
    "UX research",
  ],
  openGraph: {
    title: "Floop — contextual feedback on live sites",
    description:
      "0→1 platform design: annotate any live site, cut feedback loops, ship clearer reviews.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Floop — contextual feedback on live sites",
    description:
      "Case study on designing a platform for feedback directly on live websites.",
  },
}

export default function FloopLayout({ children }: { children: React.ReactNode }) {
  return children
}
