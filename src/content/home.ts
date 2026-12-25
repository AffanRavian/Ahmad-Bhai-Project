import type { PageMeta } from "./types";

export const home = {
  meta: {
    title: "AC, fridge and washing machine repair in Jeddah",
    description:
      "Repairs for ACs, fridges and washing machines of all brands, AC installation and annual service contracts in Al Faisaliyyah, Ash Shati and Ar Rawdah, Jeddah.",
  } satisfies PageMeta,
  heading: "AC, fridge and washing machine repair in Jeddah",
  intro: "AC blowing warm air? Tell us what it's doing and we'll arrange a visit.",

  facts: {
    label: "About us in short",
    experience: "years of experience",
    brands: { strong: "All brands", rest: "of AC, fridge and washing machine" },
    areas: "areas of Jeddah",
    contact: { strong: "Call, WhatsApp", rest: "or online" },
  },

  services: {
    heading: "What we repair and install",
    allLink: "See all services",
    cardLink: "See details",
  },
  acProblems: {
    heading: "What is your AC doing?",
    intro: "Choose one and we'll start your request with it.",
    /** `id` is the same problem in the picker. */
    choices: [
      { id: "warm-air", label: "Warm air", text: "It runs, but the room stays hot." },
      { id: "leaking", label: "Leaking water", text: "It drips inside the room." },
      { id: "noise", label: "Strange noise", text: "It rattles, buzzes or hums." },
      { id: "not-starting", label: "Won't start", text: "Nothing happens when you turn it on." },
    ],
  },
  experienceSection: {
    heading: "years of experience",
    text: "We repair ACs, fridges and washing machines of all brands. Tell us what yours is doing, and we'll arrange a visit.",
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
