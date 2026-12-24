import type { MetadataRoute } from "next";
import { readSiteEnv } from "@/lib/env";
import { sitePages } from "@/lib/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const { SITE_URL } = readSiteEnv();
  return sitePages.map(({ path }) => ({ url: SITE_URL + path }));
}
