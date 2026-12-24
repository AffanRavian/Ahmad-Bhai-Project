import type { Appliance } from "@/content/problem-picker";

/** `body` is the appliance itself; `air` is what moves, drawn with the curve from the logo. */
const drawings: Record<Appliance["id"], { width: number; body: string; air: string }> = {
  ac: {
    width: 116,
    body: "M8 4h100a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5ZM12 21h92M94 11h8",
    air: "M14 53c1-10 9-11 15-12.5 5-1.2 9-1.5 11-6M44 53c1-10 9-11 15-12.5 5-1.2 9-1.5 11-6M74 53c1-10 9-11 15-12.5 5-1.2 9-1.5 11-6",
  },
  fridge: {
    width: 40,
    body: "M9 4h22a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4ZM5 20h30M11 10.5v4M11 26v8M10 50v2.5M30 50v2.5",
    air: "M18 43c.5-5 8-3 10-10",
  },
  "washing-machine": {
    width: 46,
    body: "M7 4h32a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4ZM3 15h40M9 9.5h7M36 9.5h1M23 20a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z",
    air: "M15.5 34c4-4.5 7 2.5 15-3",
  },
  other: {
    width: 48,
    body: "M32.5 8.5a11 11 0 0 0-13.8 14L4.5 36.7a5.2 5.2 0 0 0 7.3 7.3L26 29.8a11 11 0 0 0 14-13.8l-6.5 6.5-6-1.5-1.5-6Z",
    air: "M32 47c.5-5 9-3 11-11",
  },
};

type ApplianceDrawingProps = { name: Appliance["id"]; className?: string; onDark?: boolean };

export function ApplianceDrawing({
  name,
  className = "h-11 lg:h-16",
  onDark = false,
}: ApplianceDrawingProps) {
  const { width, body, air } = drawings[name];
  return (
    <svg
      viewBox={`0 0 ${width} 56`}
      aria-hidden="true"
      className={`w-auto shrink-0 fill-none stroke-2 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={body} className="stroke-current" vectorEffect="non-scaling-stroke" />
      <path
        d={air}
        className={onDark ? "stroke-current" : "stroke-sea"}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
