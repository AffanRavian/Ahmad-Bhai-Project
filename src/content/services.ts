import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "ac-repair",
    name: "AC repair",
    summary: "For an AC that has stopped cooling, started leaking or won't turn on.",
    covers: ["Weak cooling", "Water leaks", "Noise", "Units that will not start"],
  },
  {
    slug: "ac-installation",
    name: "AC installation",
    summary: "Fitting a new AC, or a new unit in place of an old one.",
    covers: ["Split units", "Window units", "Ducted units"],
  },
  {
    slug: "fridge-repair",
    name: "Fridge repair",
    summary: "For a fridge that is too warm, too cold or leaving water on the floor.",
    covers: ["Not cooling", "Over-freezing", "Leaks", "Worn door seals"],
  },
  {
    slug: "washing-machine-repair",
    name: "Washing machine repair",
    summary: "Top-load and front-load machines that won't drain, won't spin or leak.",
    covers: ["Not draining", "Not spinning", "Leaking"],
  },
  {
    slug: "annual-service-contracts",
    name: "Annual service contracts",
    summary: "Scheduled visits through the year for your AC units and appliances.",
    covers: ["AC units", "Home appliances"],
  },
];
