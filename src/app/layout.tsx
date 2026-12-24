import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { business } from "@/content/business";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { MAIN_ID } from "@/lib/anchors";
import { readSiteEnv } from "@/lib/env";
import "./globals.css";

const { SITE_URL, SITE_INDEXABLE } = readSiteEnv();

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${business.name}: ${home.heading}`, template: `%s | ${business.name}` },
  description: home.intro,
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
};

// Lets the mobile bar sit clear of the iPhone home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={rubik.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href={`#${MAIN_ID}`}
          className="fixed top-2 left-2 z-30 -translate-y-20 rounded-control bg-ink px-4 py-3 text-white focus:translate-y-0"
        >
          {site.skipToContent}
        </a>
        <Header />
        <main id={MAIN_ID} tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
