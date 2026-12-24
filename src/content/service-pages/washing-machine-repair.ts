import type { ProblemDetail, ServicePage } from "../types";

export const washingMachineRepair: ServicePage = {
  meta: {
    title: "Washing machine repair in Jeddah",
    description:
      "Top-load and front-load washing machine repair in Jeddah, for machines that leak, won't drain or won't spin. Tell us where the wash stops.",
  },
  heading: "Washing machine repair in Jeddah",
  intro:
    "Stuck with a drum full of water or a pile of dripping clothes? We repair top-load machines, with the lid on top, and front-load machines, with a round door.",
  process: {
    heading: "How the repair works",
    steps: [
      {
        title: "Say where the wash stops",
        text: "Add whether it is a top-load or front-load machine, and copy any code you see on the display.",
      },
      {
        title: "The technician comes to repair it",
        text: "Tell us beforehand if the drum is still full or the door is locked with clothes inside.",
      },
    ],
  },
  questions: {
    heading: "Washing machine questions",
    items: [
      {
        question: "My clothes come out soaking. Is it the draining or the spinning?",
        answer:
          "Look in the drum. If there is still water in it, choose not draining. If the drum is empty but the clothes are dripping, choose not spinning.",
      },
      {
        question: "The door won't open and my clothes are inside. What should I do?",
        answer:
          "Don't force it. Many front-load machines keep the door locked while there is water inside. Tell us when you get in touch.",
      },
      {
        question: "It says it has finished, but the floor is wet. Does that count as a leak?",
        answer: "Yes, even if the wash itself was fine. Take a photo of where the water collects.",
      },
    ],
  },
  related: [
    { slug: "fridge-repair", reason: "If your fridge needs a repair too" },
    { slug: "annual-service-contracts", reason: "If you want planned visits for your appliances" },
  ],
};

export const washProblems: {
  heading: string;
  detailLabel: string;
  items: (ProblemDetail & { moment: string })[];
} = {
  heading: "Where in the wash does it go wrong?",
  detailLabel: "Watch for",
  items: [
    {
      moment: "Filling and washing",
      title: "Leaking",
      text: "Water creeps out from under the machine or around the door while the drum turns.",
      detail: "Does it start with the first water, or later?",
    },
    {
      moment: "Emptying",
      title: "Not draining",
      text: "The wash is over, but the clothes are sitting in grey water.",
      detail: "Do you hear it trying to pump?",
    },
    {
      moment: "The final spin",
      title: "Not spinning",
      text: "The drum turns slowly or not at all, and everything comes out heavy and wet.",
      detail: "Is it every load, or only big ones?",
    },
  ],
};
