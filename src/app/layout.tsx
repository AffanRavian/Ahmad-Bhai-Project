import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { MAIN_ID } from "@/lib/anchors";
import { readSiteEnv } from "@/lib/env";
import { businessJsonLd } from "@/lib/structured-data";
import "./globals.css";

const { SITE_URL, SITE_INDEXABLE } = readSiteEnv();

const barlow = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
});
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });

/**
 * Every page is drawn per visit, because each visit needs its own code in the Content Security
 * Policy (see proxy.ts).
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: business.name, template: `%s | ${business.name}` },
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
};

// Lets the mobile bar sit clear of the iPhone home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${sourceSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <JsonLd data={businessJsonLd()} />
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
