import type { MetadataRoute } from "next";
import { readSiteEnv } from "@/lib/env";

/**
 * Pages stay readable even while the site is hidden. Search engines have to read a page to find
 * its "noindex", so blocking them here could leave the address in their results.
 */
export default function robots(): MetadataRoute.Robots {
  const { SITE_URL, SITE_INDEXABLE } = readSiteEnv();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: SITE_INDEXABLE ? `${SITE_URL}/sitemap.xml` : undefined,
  };
}
