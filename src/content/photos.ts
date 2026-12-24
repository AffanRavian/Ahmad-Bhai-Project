import type { Photo } from "./types";

type PhotoName =
  | "technicianAtWork"
  | "acRepair"
  | "splitUnit"
  | "windowUnit"
  | "ductedUnit"
  | "fridgeSeal"
  | "washingMachine"
  | "technicianPortrait";

/**
 * To use a real photo: save it in public/photos at the size below, change `src`, describe the
 * photo in `alt`, and delete `isPlaceholder`. The layout keeps its shape.
 */
export const photos: Record<PhotoName, Photo> = {
  technicianAtWork: {
    src: "/photos/technician-at-work.svg",
    alt: "Photo: technician working on an appliance in a customer's home",
    width: 1600,
    height: 1200,
    isPlaceholder: true,
  },
  acRepair: {
    src: "/photos/ac-repair.svg",
    alt: "Photo: technician repairing a split AC",
    width: 1600,
    height: 1000,
    isPlaceholder: true,
  },
  splitUnit: {
    src: "/photos/split-unit.svg",
    alt: "Photo: split AC unit on a wall",
    width: 1600,
    height: 1000,
    isPlaceholder: true,
  },
  windowUnit: {
    src: "/photos/window-unit.svg",
    alt: "Photo: window AC unit",
    width: 1200,
    height: 1200,
    isPlaceholder: true,
  },
  ductedUnit: {
    src: "/photos/ducted-unit.svg",
    alt: "Photo: ceiling vent of a ducted AC",
    width: 1200,
    height: 1200,
    isPlaceholder: true,
  },
  fridgeSeal: {
    src: "/photos/fridge-seal.svg",
    alt: "Photo: technician checking a fridge door seal",
    width: 1200,
    height: 1500,
    isPlaceholder: true,
  },
  washingMachine: {
    src: "/photos/washing-machine.svg",
    alt: "Photo: technician repairing a washing machine",
    width: 1600,
    height: 1000,
    isPlaceholder: true,
  },
  technicianPortrait: {
    src: "/photos/technician-portrait.svg",
    alt: "Photo: portrait of the technician",
    width: 1200,
    height: 1500,
    isPlaceholder: true,
  },
};
