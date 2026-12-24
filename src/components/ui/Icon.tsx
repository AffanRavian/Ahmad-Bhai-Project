const paths = {
  phone:
    "M5 3.5h3.2l1.6 4.2-2.1 1.6a12 12 0 0 0 7 7l1.6-2.1 4.2 1.6V19a1.8 1.8 0 0 1-2 1.8C10.6 20.2 3.8 13.4 3.2 5.5A1.8 1.8 0 0 1 5 3.5Z",
  whatsapp:
    "M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.2 3.1ZM9 8.3c-.7 2.9 3.3 7 6.4 6.5l.5-1.7-2-1-.9.9c-1-.4-1.9-1.3-2.3-2.3l.9-.9-1-2Z",
  "arrow-left": "M19 12H5M11 6l-6 6 6 6",
  "arrow-right": "M5 12h14M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
};

export type IconName = keyof typeof paths;

/** One icon set, one stroke weight. Icons repeat nearby text, so screen readers skip them. */
export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 fill-none stroke-current stroke-2 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
