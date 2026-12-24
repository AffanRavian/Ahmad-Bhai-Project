import { areas } from "@/content/areas";
import { business, type Business } from "@/content/business";
import { home } from "@/content/home";
import { googleListing } from "@/content/reviews";
import { servicePages } from "@/content/service-pages";
import type { Fact, ServiceSlug } from "@/content/types";
import { readSiteEnv } from "./env";
import { findService, servicePath } from "./services";

/** A fact about the business in the form search engines read (schema.org). */
export type JsonLdData = Record<string, unknown>;

const { SITE_URL } = readSiteEnv();
const businessId = `${SITE_URL}/#business`;

const areaServed = areas.map(({ name }) => ({
  "@type": "Place",
  name: `${name}, ${business.city}`,
}));

/** Placeholders become undefined, and undefined values are left out of the page. */
const confirmed = (fact: Fact) => (fact.isPlaceholder ? undefined : fact.value);

export function businessJsonLd(
  source: Business = business,
  listing: Fact = googleListing,
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: source.name,
    description: home.meta.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icons/icon-512.png`,
    areaServed,
    telephone: confirmed(source.phone),
    email: confirmed(source.email),
    address: confirmed(source.address),
    hasMap: confirmed(listing),
  };
}

export function serviceJsonLd(slug: ServiceSlug): JsonLdData {
  const { name } = findService(slug);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description: servicePages[slug].meta.description,
    url: SITE_URL + servicePath(slug),
    areaServed,
    provider: { "@id": businessId },
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; href: string }[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: SITE_URL + href,
    })),
  };
}
