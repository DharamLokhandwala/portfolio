import type { Metadata } from "next";
import "./globals.css";

import { ThemeProvider } from "@/context/ThemeContext";
import ThemeRoot from "@/components/ThemeRoot";

export const metadata: Metadata = {
  title: "Dharam Lokhandwala | Designer & Builder",
  description:
    "Dharam Lokhandwala is a builder at heart who designs with intent and ships products using Cursor, Antigravity and Claude Code. Worked across Automation, Healthcare UX, CPG, B2B and B2C SaaS. Co-founded floop and Saladspace. Mentoring student entrepreneurs at IU Innovates.",
  keywords: [
    "Dharam Lokhandwala",
    "product designer",
    "builder",
    "Claude Code",
    "Cursor",
    "Antigravity",
    "AI design tools",
    "floop",
    "Saladspace",
    "IU Innovates",
    "healthcare UX",
    "Salesforce design",
    "B2B SaaS design",
    "designer who codes",
    "0 to 1 product design",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Dharam Lokhandwala — Designer & Builder",
    description:
      "Builder at heart. Designs with intent, ships with Cursor, Antigravity and Claude Code.",
    url: "https://dharamlokhandwala.work",
    siteName: "dharamlokhandwala.work",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dharam Lokhandwala — Designer & Builder",
    description:
      "Builder at heart. Designs with intent, ships with Cursor, Antigravity and Claude Code.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ThemeProvider>
          <ThemeRoot>
            {children}
          </ThemeRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
