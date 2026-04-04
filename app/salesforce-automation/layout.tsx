import type { Metadata } from "next"

/** Edit SEO for /salesforce-automation — AI flowcharts case study */
const SITE = "https://dharamlokhandwala.work"
const PATH = "/salesforce-automation"

export const metadata: Metadata = {
  title: "Salesforce automation — AI flowcharts for admins | dharamlokhandwala.work",
  description:
    "Case study: AI-generated flowcharts inside Salesforce automation tools, one-click to create, edit, and share a browser-friendly version that stakeholders can actually read and comment on.",
  keywords: [
    "Salesforce",
    "automation design",
    "flowchart",
    "AI product design",
    "admin UX",
    "B2B SaaS",
    "Dharam Lokhandwala",
    "enterprise UX",
    "workflow visualization",
  ],
  openGraph: {
    title: "Salesforce automation — AI flowcharts for admins",
    description:
      "Designing AI flowcharts so automation admins can explain and share builds faster.",
    url: `${SITE}${PATH}`,
    siteName: "dharamlokhandwala.work",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce automation — AI flowcharts for admins",
    description:
      "Case study on AI-generated flowcharts for Salesforce automation workflows.",
  },
}

export default function SalesforceAutomationLayout({ children }: { children: React.ReactNode }) {
  return children
}
