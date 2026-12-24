import type { JsonLdData } from "@/lib/structured-data";

/** Data for search engines. Browsers neither show it nor run it. */
export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      // Without the replacement, a "</script>" inside a text would end the element early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  );
}
