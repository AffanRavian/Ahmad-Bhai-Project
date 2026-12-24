import type { ComponentProps } from "react";

const variants = {
  primary: "bg-sea text-white hover:bg-sea-deep",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-deep",
  outline: "border border-sea bg-white text-ink hover:bg-mist",
  quiet: "text-ink hover:bg-white",
};

const sizes = {
  regular: "gap-2 px-5",
  /** For the mobile bar, where three buttons share one row. */
  compact: "gap-1.5 px-1 text-small",
};

type ButtonStyle = { variant: keyof typeof variants; size?: keyof typeof sizes };

const base =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-control py-2.5 text-center font-medium transition-[background-color,translate] active:translate-y-px";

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

export function ButtonLink({
  variant,
  size = "regular",
  className = "",
  ...props
}: ComponentProps<"a"> & ButtonStyle) {
  return <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}
