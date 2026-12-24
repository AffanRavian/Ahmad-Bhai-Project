import { ArrowLink } from "@/components/ui/ArrowLink";
import { site } from "@/content/site";
import type { ServicePage } from "@/content/types";
import { findService, servicePath } from "@/lib/services";

export function RelatedServices({ items }: { items: ServicePage["related"] }) {
  return (
    <div className="mt-12">
      <h2 className="text-lead font-semibold">{site.relatedServices}</h2>
      <ul className="mt-2 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ slug, reason }) => (
          <li key={slug}>
            <ArrowLink href={servicePath(slug)}>{findService(slug).name}</ArrowLink>
            <p>{reason}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
