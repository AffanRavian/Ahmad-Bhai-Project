import { spawnSync } from "node:child_process";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

// The Content Security Policy differs for each visit, so src/proxy.ts adds it.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // Stops Next.js from writing an AGENTS.md file into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Fixes both values at build time. A finished build cannot be opened to search engines later by
  // changing a variable, which would skip the check below.
  env: { SITE_URL: process.env.SITE_URL, SITE_INDEXABLE: process.env.SITE_INDEXABLE },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

/** Search engines must never list placeholder contact details. */
function refusePlaceholders() {
  const check = spawnSync(process.execPath, ["scripts/check-content.ts"], { stdio: "inherit" });
  if (check.status !== 0) {
    throw new Error(
      "SITE_INDEXABLE=true, but the placeholders listed above are still in the content. " +
        "Replace them, or build with SITE_INDEXABLE=false.",
    );
  }
}

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && process.env.SITE_INDEXABLE === "true") {
    refusePlaceholders();
  }
  return nextConfig;
}
