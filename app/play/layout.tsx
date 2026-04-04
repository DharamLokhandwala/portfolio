import type { Metadata } from "next"

/** Edit SEO for /play — experiments & taste gallery */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/play"

export const metadata: Metadata = {
  title: "Play — experiments & interactions & taste | dharamlokhandwala.work",
  description:
    "Motion, UI experiments, and side projects: landing pages, hover explorations, micro-interactions, and tools for finding visual taste.",
  keywords: [
    "UI experiments",
    "motion design",
    "interaction design",
    "playground",
    "Dharam Lokhandwala",
    "frontend experiments",
    "micro-interactions",
    "product design",
  ],
  openGraph: {
    title: "Play — experiments & interactions",
    description:
      "Gallery of experiments: interactions, UI, taste, tools.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Play — experiments & interactions",
    description: "Motion, UI experiments, and interaction design explorations.",
  },
}

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children
}
