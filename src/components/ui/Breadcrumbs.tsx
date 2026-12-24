import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { site } from "@/content/site";

import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

/** `trail` runs from the top level to the current page. Home is added here. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const crumbs = [site.navigation.home, ...trail];
  return (
    <nav aria-label={site.navigation.breadcrumbs}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="flex flex-wrap items-center text-small">
        {crumbs.map(({ name, href }, index) => {
          const isCurrent = index === crumbs.length - 1;
          return (
            <li key={href} className="flex items-center">
              {index > 0 && (
                <span aria-hidden="true" className="px-2 text-ink-soft">
                  /
                </span>
              )}
              {isCurrent ? (
                <span aria-current="page">{name}</span>
              ) : (
                <Link
                  href={href}
                  className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4"
                >
                  {name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
