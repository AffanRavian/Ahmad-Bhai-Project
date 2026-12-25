import { areas } from "@/content/areas";
import { business } from "@/content/business";
import { home } from "@/content/home";

const { label, experience, brands, areas: areasText, contact } = home.facts;

const facts = [
  { strong: business.yearsOfExperience, rest: experience },
  brands,
  { strong: String(areas.length), rest: areasText },
  contact,
];

/** Overlaps the bottom edge of the hero. */
export function HomeFacts() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <ul
          aria-label={label}
          className="relative z-10 -mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-panel bg-line shadow-glass lg:-mt-20 lg:grid-cols-4"
        >
          {facts.map(({ strong, rest }) => (
            <li key={rest} className="bg-white px-4 py-4 text-small leading-tight lg:px-7 lg:py-6">
              <strong className="block font-heading text-title font-bold text-sea">{strong}</strong>{" "}
              {rest}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
