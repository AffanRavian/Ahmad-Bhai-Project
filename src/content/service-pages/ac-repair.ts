import type { ProblemDetail, ServicePage } from "../types";

export const acRepair: ServicePage = {
  meta: {
    title: "AC repair in Jeddah",
    description:
      "AC not cooling, leaking, noisy or not starting? Tell us what it's doing and we'll arrange a visit in Al Faisaliyyah, Ash Shati or Ar Rawdah.",
  },
  heading: "AC repair in Jeddah",
  intro:
    "A room that won't cool down, a wet patch on the wall, a new rattle, or no sign of life at all. Tell us which one and we'll arrange a visit.",
  process: {
    heading: "What happens next",
    steps: [
      {
        title: "Describe the air, the water or the sound",
        text: "Pick the closest sign above and say which room the unit is in. If a noise comes and goes, record it on your phone.",
      },
      {
        title: "The technician looks at the unit",
        text: "The visit is to the room where the AC is fitted, so mention it if the unit is high up or hard to reach.",
      },
      {
        title: "Your AC is repaired",
        text: "The work is on the weak cooling, leak, noise or starting problem you called about.",
      },
    ],
  },
  questions: {
    heading: "AC questions",
    items: [
      {
        question: "The air is cold but there is hardly any of it. Is that weak cooling?",
        answer:
          "Yes, choose weak cooling and add that the air is cold. Cold air that barely moves and strong air that isn't cold are different signs, so it helps to say which one you have.",
      },
      {
        question: "It only drips on some days. Is that worth reporting?",
        answer:
          "Yes. Try to remember what those days have in common, such as very humid weather or the AC running all night.",
      },
      {
        question: "What if I would rather replace the unit?",
        answer: "We also install split, window and ducted units. Choose AC installation instead.",
      },
    ],
  },
  related: [
    { slug: "ac-installation", reason: "If you have decided to replace the unit" },
    { slug: "annual-service-contracts", reason: "If you have several AC units at home" },
  ],
};

export const acProblems: { heading: string; detailLabel: string; items: ProblemDetail[] } = {
  heading: "Which of these is your AC doing?",
  detailLabel: "Tell us",
  items: [
    {
      title: "Cooling weakly",
      text: "It runs for hours, but the room never reaches the temperature on the remote.",
      detail: "Is the air warm, or cold but weak?",
    },
    {
      title: "Leaking water",
      text: "Water drips from the indoor unit or leaves a stain on the wall below it.",
      detail: "How long does it run before the first drip?",
    },
    {
      title: "Making a noise",
      text: "You hear a rattle, buzz or grinding that wasn't there last season.",
      detail: "Does it come from the indoor or the outdoor part?",
    },
    {
      title: "Not starting",
      text: "You press the remote and nothing happens, or the unit goes off again straight away.",
      detail: "Does anything light up on the unit?",
    },
  ],
};
