/**
 * The logo's three curves (see breeze-lines.ts), tilted by 20 degrees to cross a wide screen and
 * continued on both sides, so that no band ends where a visitor can see it.
 */
const bands = [
  {
    colour: "stroke-breeze-1",
    d: "M-9.3 372.5 C24.3 288.9 76 249.2 142.6 241.5 C203.6 235 243.2 254.1 303.7 252.3 C374 250 424 212 462 170 L520 106",
  },
  {
    colour: "stroke-breeze-2",
    d: "M20 443 L42.4 391.3 C69.1 326.5 112.7 294.5 171.3 294.6 C229.8 294.6 275.7 314.5 338.7 302.3 C400.7 292.9 442.5 265.6 470.9 222.7 L510 163.7",
  },
  {
    colour: "stroke-breeze-3",
    d: "M20 450 C70 385 110 344 201.8 356.7 C258 363.3 309.7 382.2 367 371.1 C415 361.3 448.5 336.9 472.5 306.2 L513 254.5",
  },
];

/** The bands sweep in once and stop, so nothing keeps moving beside the text. */
export function BreezeBands() {
  return (
    <svg
      viewBox="60 140 430 290"
      aria-hidden="true"
      data-testid="breeze"
      className="absolute top-28 -right-17 -z-10 w-176 max-w-none overflow-visible fill-none sm:right-[-8%] sm:w-[150%] lg:top-60 lg:right-0 lg:w-full xl:top-44"
    >
      {bands.map(({ colour, d }, index) => (
        <path
          key={colour}
          d={d}
          pathLength={1}
          strokeDasharray={1}
          strokeWidth="29"
          strokeLinecap="round"
          className={`${colour} motion-safe:animate-breeze`}
          style={{ animationDelay: `${index * 140}ms` }}
        />
      ))}
    </svg>
  );
}
