import { breezeBands } from "./breeze-band-paths";

/** The logo's bands as a still, pale hint behind the top of every page except the home page. */
export function QuietBreeze() {
  return (
    <svg
      viewBox="60 140 430 290"
      aria-hidden="true"
      data-testid="breeze"
      className="absolute top-0 -right-17 -z-10 w-176 max-w-none overflow-visible fill-none stroke-breeze-quiet sm:right-0 sm:w-full"
    >
      {breezeBands.map((d) => (
        <path key={d} d={d} strokeWidth="29" />
      ))}
    </svg>
  );
}
