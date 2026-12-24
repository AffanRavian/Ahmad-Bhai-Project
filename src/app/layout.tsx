import type { Metadata } from "next";
import type { ReactNode } from "react";
import { business } from "@/content/business";
import { home } from "@/content/home";
import { readSiteEnv } from "@/lib/env";
import "./globals.css";

const { SITE_URL, SITE_INDEXABLE } = readSiteEnv();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: business.name,
  description: home.intro,
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
