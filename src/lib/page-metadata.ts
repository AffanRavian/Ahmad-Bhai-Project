import type { Metadata } from "next";
import { business } from "@/content/business";
import { sitePages, socialImageName } from "./site-pages";

export const socialImageSize = { width: 1200, height: 630 };

export function pageMetadata(path: string): Metadata {
  const page = sitePages.find((item) => item.path === path);
  if (!page) throw new Error(`Unknown page: ${path}`);

  const { title, description } = page.meta;
  const image = {
    ...socialImageSize,
    url: `/social/${socialImageName(path)}`,
    alt: `${business.name}: ${page.heading}`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en",
      siteName: business.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
