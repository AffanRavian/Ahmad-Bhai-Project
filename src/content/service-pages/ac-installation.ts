import type { ServicePage } from "../types";

export const acInstallation: ServicePage = {
  meta: {
    title: "AC installation in Jeddah: split, window and ducted",
    description:
      "Split, window and ducted AC installation in Al Faisaliyyah, Ash Shati and Ar Rawdah, Jeddah. See what to tell us about your room.",
  },
  heading: "AC installation in Jeddah",
  intro:
    "Moving in, finishing a room or replacing an old unit? We install split, window and ducted ACs.",
  process: {
    heading: "From empty wall to cool room",
    steps: [
      {
        title: "Tell us about the room",
        text: "Its rough size, which floor it is on, and what is there now: bare wall, a window opening, ducts or an old unit.",
      },
      {
        title: "The technician sees the space",
        text: "Point out where you want the cool air to reach, and any wall or window you would like to keep free.",
      },
      {
        title: "The unit goes in",
        text: "Your split, window or ducted AC is installed in the place you agreed.",
      },
    ],
  },
  questions: {
    heading: "Before you choose a unit",
    items: [
      {
        question: "I don't know which type I need. Can I still ask?",
        answer:
          "Yes. Describe the room or send a photo of it on WhatsApp. An existing window opening or ducts above the ceiling already narrow the choice.",
      },
      {
        question: "I want a window unit, but there is no opening. Is that a problem?",
        answer:
          "A window unit needs an opening of the right size in the window or wall. Tell us there isn't one. A split unit only needs a way through for its pipes, so it may suit the room better.",
      },
    ],
  },
  related: [
    { slug: "ac-repair", reason: "If the unit you have might still be worth repairing" },
    { slug: "annual-service-contracts", reason: "If you want planned visits for the new unit" },
  ],
};

export const acTypes = {
  heading: "Three kinds of AC, three kinds of space",
  detailLabel: "Useful to know",
  split: {
    title: "Split units",
    text: "One part on the wall inside and a second part outside, joined by pipes.",
    detail: "Is there a balcony, roof or outer wall for the outside part?",
  },
  window: {
    title: "Window units",
    text: "Everything in one box, fitted into an opening in the window or wall.",
    detail: "What are the width and height of the opening?",
  },
  ducted: {
    title: "Ducted units",
    text: "One hidden system that sends cool air through ducts to vents in several rooms.",
    detail: "Are the ducts already in the ceiling?",
  },
};
