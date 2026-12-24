import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 font-medium text-sea underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {children}
      <Icon
        name="arrow-right"
        className="size-5 transition-transform motion-safe:group-hover:translate-x-1"
      />
    </Link>
  );
}
