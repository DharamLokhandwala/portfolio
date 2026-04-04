import type { Metadata } from "next"

/** Edit SEO for /construction — brand case studies placeholder gallery */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/construction"

export const metadata: Metadata = {
  title: "Case study — under construction | dharamlokhandwala.work",
  description:
    "Brand and product case studies still in progress—gallery placeholder with art references. From Dharam Lokhandwala.",
  keywords: [
    "case study",
    "under construction",
    "CPG brand",
    "software brand",
    "Dharam Lokhandwala",
    "portfolio",
    "floop",
    "Saladspace",
  ],
  openGraph: {
    title: "Case study — under construction",
    description:
      "Work-in-progress case study page: art gallery placeholder until the full write-up ships.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case study — under construction",
    description: "Brand case studies in progress—placeholder gallery.",
  },
}

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  return children
}
