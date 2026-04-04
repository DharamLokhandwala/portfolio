import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CONSENT_REGION_COOKIE } from "@/lib/consent";

/**
 * ISO 3166-1 alpha-2: EU + EEA + UK where analytics cookies typically need consent.
 * Geo from `x-vercel-ip-country` when deployed on Vercel; otherwise cookie defaults to "0".
 */
const EEA_UK = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "UK",
]);

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country") ?? "";
  const needsConsent = country ? EEA_UK.has(country) : false;

  response.cookies.set(CONSENT_REGION_COOKIE, needsConsent ? "1" : "0", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)",
  ],
};
