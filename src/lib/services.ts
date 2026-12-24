import { services } from "@/content/services";
import type { Service, ServiceSlug } from "@/content/types";

export function findService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export function servicePath(slug: ServiceSlug): string {
  return `/services/${slug}`;
}
