import type { Faq } from "./types";

type FaqGroup = { heading: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    heading: "Getting in touch",
    items: [
      {
        question: "What if I don't know what is wrong?",
        answer:
          "That's fine. Tell us what you can see or hear, such as warm air, water on the floor or a new noise. The technician will look for the cause.",
      },
      {
        question: "What should I have ready when I call?",
        answer:
          "Three things: which appliance it is, what it is doing, and which area you live in. The brand is useful too, if you can see it on the front.",
      },
      {
        question: "Can I use WhatsApp instead of calling?",
        answer:
          "Yes. A photo or short video of the problem is often easier to send than to describe.",
      },
    ],
  },
  {
    heading: "What we work on",
    items: [
      {
        question: "Which brands do you repair?",
        answer: "All brands of AC, fridge and washing machine.",
      },
      {
        question: "Do you install new AC units?",
        answer: "Yes. We install split, window and ducted units.",
      },
      {
        question: "Do you repair both kinds of washing machine?",
        answer: "Yes, top-load and front-load.",
      },
      {
        question: "What is an annual service contract?",
        answer:
          "It means scheduled visits for your AC units and appliances, instead of calling only when something breaks.",
      },
    ],
  },
  {
    heading: "Where we work",
    items: [
      {
        question: "Which parts of Jeddah do you cover?",
        answer:
          "Al Faisaliyyah, Ash Shati and Ar Rawdah. If you live somewhere else, ask us before you book.",
      },
    ],
  },
];

/** The questions people have before a first call, for the home page. */
export const homeFaqs: Faq[] = faqGroups.flatMap(({ items }) => items[0] ?? []);
