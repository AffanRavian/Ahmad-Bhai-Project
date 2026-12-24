import { site } from "@/content/site";

const { navigation, footer } = site;
const pages = [...navigation.pages, footer.privacy];

type Page = (typeof pages)[number];

/** The name a page has in the menu, for its breadcrumb. */
export function findPage(href: string): Page {
  const page = pages.find((item) => item.href === href);
  if (!page) throw new Error(`Unknown page: ${href}`);
  return page;
}
