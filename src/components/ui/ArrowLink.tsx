import Link from "next/link";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  /** On glass over a photo, Sea is too pale to read. */
  onGlass?: boolean;
  children: ReactNode;
};

export function ArrowLink({ href, onGlass = false, children }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 ${onGlass ? "text-ink" : "text-sea"}`}
    >
      {children}
    </Link>
  );
}
