import type { Photo } from "./types";

type PhotoName =
  | "acGauges"
  | "acCoil"
  | "acWall"
  | "acSplit"
  | "acWindow"
  | "acDucted"
  | "fridge"
  | "fridgeSmall"
  | "washingMachine"
  | "washingMachineSmall"
  | "appliancePanel"
  | "homeLivingRoom"
  | "homeLivingRoomTall"
  | "homeAcRepair"
  | "homeAcInstallation"
  | "homeFridge"
  | "homeWashingMachine"
  | "homeContracts"
  | "homeHands"
  | "homeJeddah";

/**
 * Free stock photos, listed in docs/PHOTO_CREDITS.md. Never describe them as our team or our work.
 * `alt` says only what can be seen.
 */
export const photos: Record<PhotoName, Photo> = {
  acGauges: {
    src: "/photos/ac-gauges.jpg",
    alt: "A man holding pressure gauges beside the outdoor unit of an AC",
    width: 2000,
    height: 1125,
  },
  acCoil: {
    src: "/photos/ac-coil.jpg",
    alt: "A hand holding the tip of a leak detector against the pipes of an AC",
    width: 1200,
    height: 900,
  },
  acWall: {
    src: "/photos/ac-wall.jpg",
    alt: "A split AC on a wall, with its pipe cover running down",
    width: 1600,
    height: 1000,
  },
  acSplit: {
    src: "/photos/ac-split.jpg",
    alt: "A split AC high on the wall of a living room",
    width: 1600,
    height: 1000,
  },
  acWindow: {
    src: "/photos/ac-window.jpg",
    alt: "A window AC fitted under a raised window blind",
    width: 1200,
    height: 1200,
  },
  acDucted: {
    src: "/photos/ac-ducted.jpg",
    alt: "A hand on the grille of a large air vent in a ceiling",
    width: 1200,
    height: 1200,
  },
  fridge: {
    src: "/photos/fridge.jpg",
    alt: "A steel fridge with double doors in a white kitchen",
    width: 840,
    height: 1050,
  },
  fridgeSmall: {
    src: "/photos/fridge-small.jpg",
    alt: "The doors of a steel fridge in a white kitchen",
    width: 800,
    height: 500,
  },
  washingMachine: {
    src: "/photos/washing-machine.jpg",
    alt: "Two grey front-load machines beside a sink in a laundry room",
    width: 1600,
    height: 1000,
  },
  washingMachineSmall: {
    src: "/photos/washing-machine-small.jpg",
    alt: "The round doors of two grey front-load machines",
    width: 800,
    height: 500,
  },
  appliancePanel: {
    src: "/photos/appliance-panel.jpg",
    alt: "Two hands lifting a metal panel off an appliance",
    width: 1400,
    height: 875,
  },
  homeLivingRoom: {
    src: "/photos/home-living-room.jpg",
    alt: "A bright living room with a split AC on the wall, a sofa and two large windows",
    width: 2400,
    height: 1400,
  },
  homeLivingRoomTall: {
    src: "/photos/home-living-room-tall.jpg",
    alt: "A bright living room with a split AC on the wall, a sofa and two large windows",
    width: 960,
    height: 1600,
  },
  homeAcRepair: {
    src: "/photos/home-ac-repair.jpg",
    alt: "Two hands lifting the grille of an AC vent in a white ceiling",
    width: 1600,
    height: 899,
  },
  homeAcInstallation: {
    src: "/photos/home-ac-installation.jpg",
    alt: "A split AC high on the wall of a finished living room",
    width: 930,
    height: 930,
  },
  homeFridge: {
    src: "/photos/home-fridge.jpg",
    alt: "A white fridge with four doors in a bright kitchen",
    width: 1400,
    height: 1050,
  },
  homeWashingMachine: {
    src: "/photos/home-washing-machine.jpg",
    alt: "A white front-load washing machine beside a laundry basket",
    width: 1400,
    height: 1050,
  },
  homeContracts: {
    src: "/photos/home-contracts.jpg",
    alt: "A split AC above a dining corner and a sofa by a bright window",
    width: 1200,
    height: 1200,
  },
  homeHands: {
    src: "/photos/home-hands.jpg",
    alt: "Two hands tightening a bolt with a ratchet in sunlight",
    width: 1300,
    height: 1300,
  },
  homeJeddah: {
    src: "/photos/home-jeddah.jpg",
    alt: "A white mosque and palm trees beside the sea in Jeddah",
    width: 2400,
    height: 1350,
  },
};

/**
 * The business's own photos. Without them, the home page shows a stock photo and the About page closes
 * up. To add one, see "Add your own photos" in the README.
 */
export const ownPhotos: { technicianAtWork?: Photo; technicianPortrait?: Photo } = {};
