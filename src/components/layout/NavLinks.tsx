"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

type NavLinksProps = { listClassName: string; linkClassName: string; onNavigate?: () => void };

export function NavLinks({ listClassName, linkClassName, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  return (
    <ul className={listClassName}>
      {site.navigation.pages.map(({ name, href }) => {
        const isCurrent = pathname === href;
        const isInside = pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent ? "page" : isInside ? "true" : undefined}
              onClick={onNavigate}
              className={`flex min-h-11 items-center decoration-sun decoration-3 underline-offset-8 hover:underline aria-[current]:font-medium aria-[current]:underline ${linkClassName}`}
            >
              {name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
