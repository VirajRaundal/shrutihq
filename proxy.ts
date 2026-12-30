import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js 16 proxy convention (replaces deprecated middleware.ts).
 * Enforces strict search-engine exclusion headers on unlisted pitch rooms
 * and the printable dossier route.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  // Prevent accidental CDN/proxy indexing hints
  response.headers.set("X-Matched-Path-Scope", request.nextUrl.pathname.split("/")[1] ?? "private");
  return response;
}

export const config = {
  matcher: [
    "/gully-labs/:path*",
    "/drip-club/:path*",
    "/internal/:path*",
    "/print-dossier",
  ],
};
