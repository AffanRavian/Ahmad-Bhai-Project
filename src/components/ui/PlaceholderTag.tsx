import { site } from "@/content/site";
import type { Placeholder } from "@/content/types";
import { isDevelopment } from "@/lib/placeholders";

/** Marks contact details that are not real yet. Never shown in production. */
export function PlaceholderTag({ of }: { of: Placeholder }) {
  if (!isDevelopment || !of.isPlaceholder) return null;
  return (
    <span className="ml-2 inline-block bg-sun px-1.5 font-sans text-small font-medium text-ink">
      {site.placeholderTag}
    </span>
  );
}
