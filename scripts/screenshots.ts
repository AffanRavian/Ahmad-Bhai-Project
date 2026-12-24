import { chromium, type Page } from "@playwright/test";

/** Usage: npm run screenshots -- <output folder> [site address] */
const [folder = "docs/screenshots", address = "http://localhost:3000"] = process.argv.slice(2);

const phone = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };

const toStep2 = (page: Page) => page.getByRole("button", { name: "AC", exact: true }).click();
const toStep3 = async (page: Page) => {
  await toStep2(page);
  await page.getByRole("button", { name: "Leaking water" }).click();
};
const toRequest = async (page: Page) => {
  await toStep3(page);
  await page.getByRole("main").getByRole("link", { name: "Request a repair" }).click();
};
const backToStep1 = async (page: Page) => {
  await toStep3(page);
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Back" }).click();
};

const shots: {
  name: string;
  viewport: typeof phone;
  fullPage?: boolean;
  prepare?: (page: Page) => Promise<void>;
}[] = [
  { name: "mobile-390-step-1", viewport: phone },
  { name: "mobile-390-step-2", viewport: phone, prepare: toStep2 },
  { name: "mobile-390-step-3", viewport: phone, prepare: toStep3 },
  { name: "mobile-390-back-to-step-1", viewport: phone, prepare: backToStep1 },
  { name: "mobile-390-request", viewport: phone, prepare: toRequest },
  { name: "mobile-390-full-page", viewport: phone, fullPage: true },
  { name: "desktop-1440", viewport: desktop },
  { name: "desktop-1440-step-2", viewport: desktop, prepare: toStep2 },
  { name: "desktop-1440-step-3", viewport: desktop, prepare: toStep3 },
  { name: "desktop-1440-full-page", viewport: desktop, fullPage: true },
];

const browser = await chromium.launch();
await Promise.all(
  shots.map(async ({ name, viewport, fullPage, prepare }) => {
    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: viewport === phone ? 2 : 1,
      reducedMotion: "reduce",
    });
    await page.goto(address, { waitUntil: "networkidle" });
    await prepare?.(page);
    if (fullPage) {
      // A full-height window keeps the fixed mobile bar at the bottom, not across the middle.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.setViewportSize({ width: viewport.width, height });
    }
    // Otherwise the last click leaves a hover style on whatever is under the pointer.
    await page.mouse.move(0, 0);
    await page.screenshot({ path: `${folder}/${name}.png` });
  }),
);
await browser.close();
