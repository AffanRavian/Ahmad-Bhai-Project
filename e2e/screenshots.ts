import { chromium, type Page } from "@playwright/test";
import { pages } from "./pages.ts";

/** Usage: npm run screenshots -- <output folder> [site address] */
const [folder = "docs/screenshots", address = "http://localhost:3000"] = process.argv.slice(2);
const AT_ONCE = 5;

const sizes = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } };
type Size = keyof typeof sizes;

type Shot = {
  name: string;
  path: string;
  size: Size;
  /** Without this the whole page is captured. */
  prepare?: (page: Page) => Promise<void>;
};

const toStep2 = (page: Page) => page.getByRole("button", { name: /^AC/ }).click();
const toStep3 = async (page: Page) => {
  await toStep2(page);
  await page.getByRole("button", { name: "Leaking water" }).click();
};

const fileName = (path: string) => {
  if (path === "/") return "home";
  if (path === "/this-page-does-not-exist") return "not-found";
  return path.slice(1).replaceAll("/", "-");
};

const shots: Shot[] = [
  ...(["mobile", "desktop"] as const).flatMap((size) =>
    pages.map((path) => ({ name: `${fileName(path)}-${sizes[size].width}`, path, size })),
  ),
  { name: "home-first-screen-390", path: "/", size: "mobile", prepare: async () => {} },
  { name: "home-first-screen-1440", path: "/", size: "desktop", prepare: async () => {} },
  { name: "picker-step-2-390", path: "/", size: "mobile", prepare: toStep2 },
  { name: "picker-step-3-390", path: "/", size: "mobile", prepare: toStep3 },
  {
    name: "menu-open-390",
    path: "/services",
    size: "mobile",
    prepare: (page) => page.getByRole("button", { name: "Menu" }).click(),
  },
];

async function capture(page: Page, { name, path, size, prepare }: Shot) {
  await page.goto(address + path, { waitUntil: "networkidle" });
  if (prepare) {
    await prepare(page);
  } else {
    // A full-height window keeps the fixed mobile bar at the bottom, not across the middle.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: sizes[size].width, height });
    await page.waitForFunction(() => [...document.images].every((image) => image.complete));
  }
  // Otherwise the last click leaves a hover style on whatever is under the pointer.
  await page.mouse.move(0, 0);
  await page.screenshot({ path: `${folder}/${name}.png` });
}

const browser = await chromium.launch();
const queue = [...shots];
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let shot = queue.shift(); shot; shot = queue.shift()) {
      const page = await browser.newPage({
        viewport: sizes[shot.size],
        deviceScaleFactor: shot.size === "mobile" ? 2 : 1,
        reducedMotion: "reduce",
      });
      await capture(page, shot);
      await page.close();
    }
  }),
);
await browser.close();
