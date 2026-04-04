"use client";

import { useLayoutEffect, useState } from "react";
import Script from "next/script";
import { useTheme } from "@/context/ThemeContext";
import {
  ANALYTICS_CONSENT_STORAGE_KEY,
  CLARITY_PROJECT_ID,
  CONSENT_REGION_COOKIE,
} from "@/lib/consent";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const row = document.cookie.split("; ").find((r) => r.startsWith(`${name}=`));
  if (!row) return null;
  return decodeURIComponent(row.slice(name.length + 1));
}

const CLARITY_SNIPPET = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`;

export default function AnalyticsConsent() {
  const { theme } = useTheme();
  const [clarityOn, setClarityOn] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const isDark = theme === "dark";

  useLayoutEffect(() => {
    const consentRequired = readCookie(CONSENT_REGION_COOKIE) === "1";
    if (!consentRequired) {
      setClarityOn(true);
      return;
    }
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    } catch {
      /* private mode / quota */
    }
    if (stored === "accepted") {
      setClarityOn(true);
      return;
    }
    if (stored === "declined") {
      setClarityOn(false);
      return;
    }
    setShowBanner(true);
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, "accepted");
    } catch {
      /* ignore */
    }
    setShowBanner(false);
    setClarityOn(true);
  };

  const decline = () => {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, "declined");
    } catch {
      /* ignore */
    }
    setShowBanner(false);
    setClarityOn(false);
  };

  const bg = isDark ? "rgba(32,32,32,0.97)" : "rgba(249,249,249,0.97)";
  const border = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
  const text = isDark ? "#d9d9d9" : "#454545";
  const muted = isDark ? "#888" : "#7a7a7a";
  const btnPrimaryBg = isDark ? "#f4f4f4" : "#202020";
  const btnPrimaryFg = isDark ? "#202020" : "#f9f9f9";
  const btnGhostBorder = isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)";

  const btnBase = {
    fontFamily: "General Sans, system-ui, sans-serif",
    fontWeight: 500,
    fontSize: 14,
    padding: "10px 18px",
    borderRadius: 8,
    cursor: "pointer",
    transition: "opacity 0.2s ease, background 0.2s ease",
  } as const;

  return (
    <>
      {clarityOn ? (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {CLARITY_SNIPPET}
        </Script>
      ) : null}

      {showBanner ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-analytics-title"
          aria-describedby="consent-analytics-desc"
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10000,
            padding: "16px 20px 20px",
            paddingBottom: "max(20px, env(safe-area-inset-bottom))",
            background: bg,
            borderTop: `1px solid ${border}`,
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: isDark
              ? "0 -8px 32px rgba(0,0,0,0.35)"
              : "0 -8px 32px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              maxWidth: 720,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div>
              <p
                id="consent-analytics-title"
                style={{
                  fontFamily: "Clash Grotesk, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: 16,
                  letterSpacing: "-0.02em",
                  color: isDark ? "#f4f4f4" : "#202020",
                  margin: "0 0 8px",
                }}
              >
                Analytics cookies
              </p>
              <p
                id="consent-analytics-desc"
                style={{
                  fontFamily: "General Sans, system-ui, sans-serif",
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: text,
                  margin: 0,
                }}
              >
                We use Microsoft Clarity to understand how the site is used (session
                recordings and heatmaps). This is optional and only runs if you accept.
                See{" "}
                <a
                  href="https://learn.microsoft.com/en-us/clarity/faq"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: muted, textDecoration: "underline" }}
                >
                  Clarity and privacy
                </a>
                .
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                onClick={decline}
                style={{
                  ...btnBase,
                  background: "transparent",
                  color: text,
                  border: `1px solid ${btnGhostBorder}`,
                }}
              >
                Decline
              </button>
              <button
                type="button"
                onClick={accept}
                style={{
                  ...btnBase,
                  background: btnPrimaryBg,
                  color: btnPrimaryFg,
                  border: "none",
                }}
              >
                Accept analytics
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
