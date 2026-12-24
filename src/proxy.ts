import { NextResponse, type NextRequest } from "next/server";
import { readSiteEnv } from "@/lib/env";
import { isDevelopment } from "@/lib/placeholders";
import { contentSecurityPolicy } from "@/lib/security-policy";

const isHttps = readSiteEnv().SITE_URL.startsWith("https:");

/** Gives each page its own Content Security Policy. Next.js copies the nonce to its scripts. */
export function proxy(request: NextRequest) {
  const nonce = crypto.randomUUID();
  const policy = contentSecurityPolicy({ nonce, isDevelopment, isHttps });

  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api/|_next/static|_next/image|social/|.*\\.(?:png|svg|ico|xml|txt)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
