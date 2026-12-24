import { home } from "@/content/home";
import {
  aboutPage,
  areasPage,
  contactPage,
  faqPage,
  privacyPage,
  servicesPage,
} from "@/content/pages";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import type { PageMeta } from "@/content/types";
import { servicePath } from "./services";

type SitePage = { path: string; heading: string; meta: PageMeta };

/** Every page search engines may list. Metadata, social images and the sitemap all start here. */
export const sitePages: SitePage[] = [
  { path: "/", ...home },
  { path: "/services", ...servicesPage },
  ...services.map(({ slug }) => ({ path: servicePath(slug), ...servicePages[slug] })),
  { path: "/areas", ...areasPage },
  { path: "/about", ...aboutPage },
  { path: "/faq", ...faqPage },
  { path: "/contact", ...contactPage },
  { path: "/privacy", ...privacyPage },
];

/** "/services/ac-repair" becomes "services-ac-repair.png". */
export function socialImageName(path: string): string {
  return `${path.slice(1).replaceAll("/", "-") || "home"}.png`;
}
