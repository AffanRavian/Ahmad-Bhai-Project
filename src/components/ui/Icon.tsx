const paths = {
  phone:
    "M5 3.5h3.2l1.6 4.2-2.1 1.6a12 12 0 0 0 7 7l1.6-2.1 4.2 1.6V19a1.8 1.8 0 0 1-2 1.8C10.6 20.2 3.8 13.4 3.2 5.5A1.8 1.8 0 0 1 5 3.5Z",
  whatsapp:
    "M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.2 3.1ZM9 8.3c-.7 2.9 3.3 7 6.4 6.5l.5-1.7-2-1-.9.9c-1-.4-1.9-1.3-2.3-2.3l.9-.9-1-2Z",
  "arrow-left": "M19 12H5M11 6l-6 6 6 6",
  "arrow-right": "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  mail: "M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5ZM3.5 7.5 12 13.5l8.5-6",
  pin: "M12 21c4.5-4.7 7-8 7-11.2A7 7 0 0 0 5 9.8C5 13 7.5 16.3 12 21ZM12 12.3a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5.2l3.3 2",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.8l-5.3 2.9 1.1-5.9L3.5 9.7l5.9-.8Z",
  alert: "M12 3.5 2.8 19.5h18.4ZM12 10v4M12 16.8v.2",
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
