import { breezeBands } from "./breeze-band-paths";

const colours = ["stroke-breeze-1", "stroke-breeze-2", "stroke-breeze-3"];

/** The bands sweep in once and stop, so nothing keeps moving beside the text. */
export function BreezeBands() {
  return (
    <svg
      viewBox="60 140 430 290"
      aria-hidden="true"
      data-testid="breeze"
      className="absolute top-28 -right-17 -z-10 w-176 max-w-none overflow-visible fill-none sm:right-[-8%] sm:w-[150%] lg:top-60 lg:right-0 lg:w-full xl:top-44"
    >
      {breezeBands.map((d, index) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeDasharray={1}
          strokeWidth="29"
          strokeLinecap="round"
          className={`${colours[index]} motion-safe:animate-breeze`}
          style={{ animationDelay: `${index * 140}ms` }}
        />
      ))}
    </svg>
  );
}
