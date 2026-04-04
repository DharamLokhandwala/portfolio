import type { Metadata } from "next"

/** Edit SEO for /voiceai — Voice AI & healthcare UX case study */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/voiceai"

export const metadata: Metadata = {
  title: "Voice AI — patient understanding after discharge | dharamlokhandwala.work",
  description:
    "Case study: Voice AI for medication teach-back after hospital discharge—healthcare UX, patient comprehension, and clinician-friendly workflows (Healthwise / WebMD context).",
  keywords: [
    "healthcare UX",
    "Voice AI",
    "patient education",
    "medication adherence",
    "teach-back method",
    "Dharam Lokhandwala",
    "clinical UX",
    "Healthwise",
    "medical instructions",
  ],
  openGraph: {
    title: "Voice AI — patient understanding after discharge",
    description:
      "Product design for voice-based checks on patient understanding of discharge instructions.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voice AI — patient understanding after discharge",
    description:
      "Healthcare UX case study: Voice AI to support teach-back after discharge.",
  },
}

export default function VoiceAILayout({ children }: { children: React.ReactNode }) {
  return children
}
