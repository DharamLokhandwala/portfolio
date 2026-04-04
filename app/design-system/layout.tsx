import type { Metadata } from "next"

/** Edit SEO for /design-system — internal tokens & reference (optional page) */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/design-system"

export const metadata: Metadata = {
  title: "Design system — tokens & reference | dharamlokhandwala.work",
  description:
    "Portfolio design tokens, type, and color reference used across dharamlokhandwala.work—living notes for consistency and handoff.",
  keywords: [
    "design system",
    "design tokens",
    "typography",
    "color palette",
    "Dharam Lokhandwala",
    "portfolio",
    "UI reference",
  ],
  openGraph: {
    title: "Design system — tokens & reference",
    description: "Colors, type, and variables used across the portfolio site.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Design system — tokens & reference",
    description: "Portfolio design tokens and UI reference.",
  },
}

export default function DesignSystemLayout({ children }: { children: React.ReactNode }) {
  return children
}
