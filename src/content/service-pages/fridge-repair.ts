import type { ProblemDetail, ServicePage } from "../types";

export const fridgeRepair: ServicePage = {
  meta: {
    title: "Fridge repair in Jeddah",
    description:
      "Fridge not cooling, freezing your food, leaking or not sealing? Request a fridge repair in Al Faisaliyyah, Ash Shati or Ar Rawdah, Jeddah.",
  },
  heading: "Fridge repair in Jeddah",
  intro:
    "Milk going off early, or lettuce frozen solid? Whether it is too warm, too cold or leaving a puddle, tell us and we'll arrange a visit.",
  process: {
    heading: "Getting your fridge repaired",
    steps: [
      {
        title: "Say what is happening to the food",
        text: "Is it spoiling, freezing, or fine? And is it the fridge, the freezer or both? That says more than a temperature reading.",
      },
      {
        title: "The technician comes to your kitchen",
        text: "Clear the shelf or drawer where you see ice or water, so the technician can get to it.",
      },
      {
        title: "The fridge is repaired",
        text: "That may mean the cooling, the leak or the rubber seal around the door.",
      },
    ],
  },
  questions: {
    heading: "Fridge questions",
    items: [
      {
        question: "The freezer works but the fridge part is warm. How is that possible?",
        answer:
          "In many models one cooling system feeds both parts, so one can fail while the other seems normal. Tell us exactly that, because it is a useful clue.",
      },
      {
        question: "How can I tell if the door seal is worn?",
        answer:
          "Close the door on a sheet of paper and pull gently. If the paper slides out with no grip, the rubber may be worn. Try it at the top, side and bottom.",
      },
      {
        question: "Is ice on the back wall normal?",
        answer:
          "A thin frost that comes and goes can be. A layer that keeps growing, or food freezing on the shelves, is worth telling us about.",
      },
    ],
  },
  related: [
    { slug: "washing-machine-repair", reason: "If the water on the floor isn't from the fridge" },
    { slug: "annual-service-contracts", reason: "If you want planned visits for your appliances" },
  ],
};

export const fridgeProblems: {
  heading: string;
  detailLabel: string;
  tooWarm: ProblemDetail & { label: string };
  tooCold: ProblemDetail & { label: string };
  others: ProblemDetail[];
} = {
  heading: "Too warm, too cold, or something else?",
  detailLabel: "Worth mentioning",
  tooWarm: {
    label: "Too warm",
    title: "Not cooling",
    text: "Drinks aren't cold, leftovers spoil in a day, or the motor seems to run without a break.",
    detail: "Is the freezer still keeping things frozen?",
  },
  tooCold: {
    label: "Too cold",
    title: "Over-freezing",
    text: "Vegetables turn to ice in the drawer, or frost builds up on the back wall.",
    detail: "Is it every shelf, or only near the back?",
  },
  others: [
    {
      title: "Leaking",
      text: "Water gathers under the vegetable drawer or runs out onto the kitchen floor.",
      detail: "Is the water inside, outside or both?",
    },
    {
      title: "Worn door seal",
      text: "The rubber is cracked or flattened, and the door no longer pulls itself shut.",
      detail: "Which door is it, and which side has the gap?",
    },
  ],
};
