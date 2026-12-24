import type { Placeholder } from "@/content/types";

export const isDevelopment = process.env.NODE_ENV !== "production";

/** Placeholders are for the people building the site, so visitors must not see them. */
export function canShow(item: Placeholder, inDevelopment = isDevelopment): boolean {
  return inDevelopment || !item.isPlaceholder;
}
