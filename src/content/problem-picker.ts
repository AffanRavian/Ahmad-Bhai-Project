import type { ServiceSlug } from "./types";

export type Problem = {
  id: string;
  label: string;
  reply: string;
  /** Only where the answer, not the appliance, decides the service. */
  service?: ServiceSlug;
};

export type Appliance = {
  id: "ac" | "fridge" | "washing-machine" | "other";
  label: string;
  /** A few examples, shown where there is room for them. */
  hint?: string;
  question: string;
  service?: ServiceSlug;
  problems: Problem[];
};

const notSure = (reply: string): Problem => ({ id: "not-sure", label: "I'm not sure", reply });

export const appliances: Appliance[] = [
  {
    id: "ac",
    service: "ac-repair",
    label: "AC",
    hint: "Not cooling, leaking or noisy",
    question: "What is it doing?",
    problems: [
      {
        id: "warm-air",
        label: "Blowing warm or weak air",
        reply: "We repair weak cooling. It helps to say whether the air is warm, or cold but weak.",
      },
      {
        id: "leaking",
        label: "Leaking water",
        reply: "We repair water leaks. It helps to say where it drips and when it starts.",
      },
      {
        id: "noise",
        label: "Making a noise",
        reply: "It helps to say what the noise sounds like and when you hear it.",
      },
      {
        id: "not-starting",
        label: "Not turning on",
        reply: "We repair units that won't start. It helps to say whether any light comes on.",
      },
      notSure("Describe what you see or hear, and the technician will look for the cause."),
    ],
  },
  {
    id: "fridge",
    service: "fridge-repair",
    label: "Fridge",
    question: "What is it doing?",
    problems: [
      {
        id: "not-cooling",
        label: "Not cooling",
        reply: "It helps to say whether the freezer is still cold.",
      },
      {
        id: "over-freezing",
        label: "Freezing everything",
        reply:
          "We repair over-freezing. It helps to say whether it is every shelf, or only near the back.",
      },
      {
        id: "leaking",
        label: "Leaking water",
        reply: "It helps to say whether the water is inside the fridge or on the floor.",
      },
      {
        id: "door-seal",
        label: "Door not sealing",
        reply: "We repair worn door seals. It helps to say which door has the gap.",
      },
      notSure("Tell us what you noticed first, such as spoiled food or water on the floor."),
    ],
  },
  {
    id: "washing-machine",
    service: "washing-machine-repair",
    label: "Washing machine",
    question: "What is it doing?",
    problems: [
      {
        id: "not-draining",
        label: "Not draining",
        reply: "We repair machines that won't empty, both top-load and front-load.",
      },
      {
        id: "not-spinning",
        label: "Not spinning",
        reply: "We repair top-load and front-load machines. It helps to say which one you have.",
      },
      {
        id: "leaking",
        label: "Leaking water",
        reply: "It helps to say when it leaks: while filling, washing or emptying.",
      },
      notSure("Say where in the wash it goes wrong, and copy any code you see on the display."),
    ],
  },
  {
    id: "other",
    label: "Something else",
    question: "What do you need?",
    problems: [
      {
        id: "ac-installation",
        service: "ac-installation",
        label: "A new AC installed",
        reply: "We install split, window and ducted units. Tell us which one you have or want.",
      },
      {
        id: "service-contract",
        service: "annual-service-contracts",
        label: "Yearly service visits",
        reply:
          "That's our annual service contract: scheduled visits for your AC units and appliances.",
      },
      notSure("Tell us about it in your own words, and we'll say if we can help."),
    ],
  },
];

export const pickerText = {
  firstQuestion: "What needs fixing?",
  summaryHeading: "Thanks, that helps",
  step: (current: number, total: number) => `Step ${current} of ${total}`,
  yourAnswers: "You told us",
  back: "Back",
  next: "Next",
};
