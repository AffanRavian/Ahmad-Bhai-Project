import type { ServicePage } from "../types";

export const annualContracts: ServicePage = {
  meta: {
    title: "Annual service contracts for ACs and appliances in Jeddah",
    description:
      "Scheduled visits through the year for the AC units and appliances in your home in Al Faisaliyyah, Ash Shati or Ar Rawdah, Jeddah.",
  },
  heading: "Annual service contracts",
  intro:
    "Rather than waiting for a breakdown in August, have visits scheduled through the year for your AC units and appliances.",
  process: {
    heading: "Setting one up",
    steps: [
      {
        title: "Count what you have",
        text: "Walk through the rooms and list each AC unit, then the fridge, washing machine and anything else you want to include.",
      },
      {
        title: "Talk it through with us",
        text: "Ask what the contract covers and how the visits are spread, so you know before you decide.",
      },
      {
        title: "The visits are scheduled",
        text: "The technician comes at the planned times, without you having to remember to call.",
      },
    ],
  },
  questions: {
    heading: "Contract questions",
    items: [
      {
        question: "Something is already broken. Should I start with a contract?",
        answer:
          "No, request that repair first. A contract is about planned visits, so you can talk about it once the urgent problem is dealt with.",
      },
      {
        question: "Can one contract include ACs and appliances?",
        answer: "Yes. The visits can be for your AC units and your home appliances.",
      },
    ],
  },
  related: [
    { slug: "ac-repair", reason: "If an AC has already stopped cooling" },
    { slug: "fridge-repair", reason: "If the fridge can't wait for a planned visit" },
    { slug: "washing-machine-repair", reason: "If the laundry is already piling up" },
  ],
};

export const contractComparison = {
  heading: "A single repair or a yearly contract?",
  columns: { repair: "Single repair", contract: "Yearly contract" },
  rows: [
    {
      question: "When does it fit?",
      repair: "Something has gone wrong",
      contract: "You want visits planned ahead",
    },
    {
      question: "What is it for?",
      repair: "One AC, fridge or washing machine",
      contract: "Your AC units and appliances together",
    },
    {
      question: "How does it start?",
      repair: "You tell us what the machine is doing",
      contract: "You tell us what you have at home",
    },
  ],
};
