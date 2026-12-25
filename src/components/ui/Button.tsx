import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-sea text-white hover:bg-sea-deep",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-deep",
  outline: "border border-sea bg-white text-ink hover:bg-mist",
  /** Rare on purpose: it is the brightest thing on the page. */
  sun: "bg-sun text-ink hover:bg-white",
  quiet: "text-ink hover:bg-white",
};

const sizes = {
  regular: "gap-2 px-5",
  /** For the mobile bar, where three buttons share one row. */
  compact: "gap-1.5 px-1",
};

type ButtonStyle = { variant: keyof typeof variants; size?: keyof typeof sizes };

const base =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-control py-2.5 text-center font-heading text-button font-semibold transition-[background-color,translate] active:translate-y-px";

export function Button({
  variant,
  size = "regular",
  className = "",
  ...props
}: ComponentProps<"button"> & ButtonStyle) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}

/** Pages of this site open through the router; phone, WhatsApp and same-page links do not. */
export function ButtonLink({
  variant,
  size = "regular",
  className = "",
  href,
  ...props
}: ComponentProps<"a"> & ButtonStyle & { href: string }) {
  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
