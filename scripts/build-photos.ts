import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

/**
 * Crops the full-size photos in photos-to-add/ (not in git) around their subject and gives them all
 * the same colour treatment. The results go to public/photos/. Sources: docs/PHOTO_CREDITS.md.
 */
type Crop = {
  from: string;
  /** Left edge, top edge and width, as a share of the original. */
  left: number;
  top: number;
  width: number;
  /** Size of the exported file. */
  size: [width: number, height: number];
  /** Where the colour is the light itself: a blue sky would turn pink, a sunny room grey. */
  keepsTint?: true;
  /** Extra light for a photo that looks dull beside the others. 1 changes nothing. */
  light?: number;
};

const crops: Record<string, Crop> = {
  "ac-gauges": { from: "ac-technician", left: 0, top: 0.235, width: 1, size: [2000, 1125] },
  "ac-coil": { from: "ac-technician-tall", left: 0.22, top: 0.37, width: 0.78, size: [1200, 900] },
  // Starts to the right of the maker's logo.
  "ac-wall": { from: "ac-wall", left: 0.155, top: 0.02, width: 0.845, size: [1600, 1000] },
  "ac-split": { from: "ac-living-room", left: 0, top: 0.07, width: 1, size: [1600, 1000] },
  "ac-window": { from: "ac-window", left: 0, top: 0.217, width: 1, size: [1200, 1200] },
  "ac-ducted": { from: "ac-ducted", left: 0.3, top: 0, width: 0.562, size: [1200, 1200] },
  // Both fridge crops start below the maker's logo.
  fridge: { from: "fridge", left: 0.133, top: 0.33, width: 0.357, size: [840, 1050] },
  "fridge-small": { from: "fridge", left: 0.12, top: 0.33, width: 0.42, size: [800, 500] },
  "washing-machine": {
    from: "washing-machine",
    left: 0.2,
    top: 0.2,
    width: 0.75,
    size: [1600, 1000],
  },
  "washing-machine-small": {
    from: "washing-machine",
    left: 0.33,
    top: 0.28,
    width: 0.38,
    size: [800, 500],
  },
  // Hands only: a face beside our text would look like one of our own people.
  "appliance-panel": {
    from: "appliance-technician",
    left: 0.17,
    top: 0.49,
    width: 0.8,
    size: [1400, 875],
  },

  // The home page. The top is cut so that the AC sits just below the header.
  "home-living-room": {
    from: "home-living-room",
    left: 0,
    top: 0.12,
    width: 1,
    size: [2400, 1400],
    keepsTint: true,
  },
  // For phones: the AC lands in the gap between the text and the picker.
  "home-living-room-tall": {
    from: "home-living-room",
    left: 0.575,
    top: 0,
    width: 0.4,
    size: [960, 1600],
    keepsTint: true,
  },
  "home-ac-repair": { from: "ac-ducted", left: 0, top: 0, width: 1, size: [1600, 899] },
  "home-ac-installation": {
    from: "home-split",
    left: 0.08,
    top: 0.12,
    width: 0.39,
    size: [930, 930],
  },
  "home-fridge": { from: "home-fridge", left: 0.12, top: 0, width: 0.88, size: [1400, 1050] },
  "home-washing-machine": {
    from: "home-washing-machine",
    left: 0,
    top: 0.43,
    width: 1,
    size: [1400, 1050],
  },
  "home-contracts": {
    from: "home-contracts",
    left: 0,
    top: 0.04,
    width: 1,
    size: [1200, 1200],
    light: 1.22,
  },
  // Leaves out the boot on the right.
  "home-hands": { from: "home-hands", left: 0.13, top: 0, width: 0.55, size: [1300, 1300] },
  "home-jeddah": {
    from: "home-jeddah",
    left: 0,
    top: 0,
    width: 1,
    size: [2400, 1350],
    keepsTint: true,
  },
};

/** How far each photo moves towards neutral light: 0 changes nothing, 1 removes the whole tint. */
const NEUTRAL = 0.45;
const SATURATION = 0.92;
/** Dark photos are lifted halfway towards this brightness (0 to 255). Bright ones stay as they are. */
const BRIGHTNESS = 135;

const path = (file: string) => fileURLToPath(new URL(`../${file}`, import.meta.url));

async function exportPhoto(
  name: string,
  { from, left, top, width, size, keepsTint, light = 1 }: Crop,
) {
  const source = path(`photos-to-add/${from}.jpg`);
  const original = await sharp(source).metadata();
  const cropWidth = Math.floor(original.width * width);
  const cropped = await sharp(source)
    .extract({
      left: Math.floor(original.width * left),
      top: Math.floor(original.height * top),
      width: cropWidth,
      height: Math.floor((cropWidth * size[1]) / size[0]),
    })
    .resize(...size)
    .toColourspace("srgb")
    .toBuffer();

  const means = (await sharp(cropped).stats()).channels.slice(0, 3).map(({ mean }) => mean);
  const grey = means.reduce((sum, mean) => sum + mean, 0) / means.length;
  const exposure = light * Math.max(1, Math.sqrt(BRIGHTNESS / grey));
  const gains = means.map((mean) => exposure * (grey / mean) ** (keepsTint ? 0 : NEUTRAL));

  await sharp(cropped)
    .linear(gains, [0, 0, 0])
    .modulate({ saturation: SATURATION })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path(`public/photos/${name}.jpg`));
}

await mkdir(path("public/photos"), { recursive: true });
await Promise.all(Object.entries(crops).map(([name, crop]) => exportPhoto(name, crop)));
