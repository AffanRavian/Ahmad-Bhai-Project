import { breezeLines } from "@/components/ui/breeze-lines";

const colours = ["stroke-breeze-1", "stroke-breeze-2", "stroke-breeze-3"];

/**
 * The logo's three curves, enlarged until they become air moving across the page, and tilted so
 * they cross a wide screen. They sweep in once and stop, so nothing keeps moving beside the text.
 */
export function BreezeBands() {
  return (
    <svg
      viewBox="60 140 430 290"
      aria-hidden="true"
      className="absolute top-28 -right-22 -z-10 w-224 max-w-none fill-none sm:right-[-8%] sm:w-[150%] lg:top-60 lg:right-0 lg:w-full xl:top-44"
    >
      <g transform="rotate(20 262 285)">
        {breezeLines.map((line, index) => (
          <path
            key={line.id}
            d={line.d}
            pathLength={1}
            strokeDasharray={1}
            strokeWidth="29"
            strokeLinecap="round"
            className={`${colours[index]} motion-safe:animate-breeze`}
            style={{ animationDelay: `${index * 140}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}
