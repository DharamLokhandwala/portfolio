import type { Metadata } from "next";
import "./globals.css";

import { ThemeProvider } from "@/context/ThemeContext";
import ThemeRoot from "@/components/ThemeRoot";

export const metadata: Metadata = {
  title: "dharamlokhandwala.work",
  description: "Portfolio",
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
