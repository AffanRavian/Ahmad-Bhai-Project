import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test.skip(({ browserName }) => browserName !== "chromium", "Only Chromium can start this way");
// The same as choosing "Very large" text in the browser's settings: 32px instead of 16px.
test.use({
  viewport: { width: 1280, height: 900 },
  launchOptions: async ({ browserName }, provide) =>
    provide(browserName === "chromium" ? { args: ["--blink-settings=defaultFontSize=32"] } : {}),
});

test("text set to 200% in the browser breaks nothing", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const { size, overflow } = await page.evaluate(() => ({
      size: getComputedStyle(document.documentElement).fontSize,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }));
    expect(size).toBe("32px");
    expect(overflow, path).toBe(0);
  }
});
