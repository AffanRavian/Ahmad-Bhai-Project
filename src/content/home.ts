import type { PageMeta } from "./types";

export const home = {
  meta: {
    title: "AC, fridge and washing machine repair in Jeddah",
    description:
      "Repairs for ACs, fridges and washing machines of all brands, AC installation and annual service contracts in Al Faisaliyyah, Ash Shati and Ar Rawdah, Jeddah.",
  } satisfies PageMeta,
  heading: "AC, fridge and washing machine repair in Jeddah",
  intro: "AC blowing warm air? Tell us what it's doing and we'll arrange a visit.",
  experience: "years of experience",
  coverage: "We repair all brands in",
  /** Phones split the line above in two: this part near the heading, the areas under the picker. */
  brandsShort: "All brands.",
  areasShort: "We work in",

  services: {
    heading: "What we repair and install",
    allLink: "Compare all services",
  },
  experienceSection: {
    heading: "years of experience",
    text: "We repair ACs, fridges and washing machines of all brands.",
    link: "About us",
  },
  areas: {
    heading: "Where we work",
    text: "Three areas of Jeddah. Live somewhere else? Ask us before you book.",
    link: "More about the areas",
  },
  questions: {
    heading: "Before you get in touch",
    link: "Read all questions",
  },
};
