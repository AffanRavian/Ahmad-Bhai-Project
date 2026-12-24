import { expect, test } from "@playwright/test";
import { pages } from "./pages";

const widths = [360, 768, 1440];

for (const path of pages) {
  for (const width of widths) {
    test(`${path} works at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

      // A trial click fails if anything, such as the header or the mobile bar, covers the control.
      for (const control of await page.locator("main, footer").locator("a, button").all()) {
        const box = await control.boundingBox();
        if (!box) continue;
        await control.click({ trial: true, timeout: 5000 });
        // Allows for the browser rounding 44px down by a fraction.
        expect(Math.round(Math.min(box.width, box.height))).toBeGreaterThanOrEqual(44);
      }
    });
  }
}

test("every internal link and section link leads somewhere", async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    links
      .filter((link) => link.startsWith(new URL(page.url()).origin))
      .forEach((l) => found.add(l));
  }

  for (const link of found) {
    if (link.includes("this-page-does-not-exist")) continue;
    const response = await request.get(link);
    expect(response.status(), link).toBe(200);
    const id = new URL(link).hash.slice(1);
    if (id) expect(await response.text(), link).toContain(`id="${id}"`);
  }
  expect(found.size).toBeGreaterThan(12);
});

test("titles and descriptions are unique", async ({ page }) => {
  const seen: string[] = [];
  for (const path of pages.slice(0, -1)) {
    await page.goto(path);
    seen.push(await page.title());
    seen.push((await page.locator('meta[name="description"]').getAttribute("content")) ?? "");
  }
  expect(new Set(seen).size).toBe(seen.length);
});

test("no page makes a claim the owner has not confirmed", async ({ page }) => {
  const forbidden =
    /hvac|maintenance|24\s*\/\s*7|same.day|warrant|guarantee|certifi|free quote|trusted|\bSAR\b|\bprices?\b|ali cooling jeddah/i;
  for (const path of pages) {
    await page.goto(path);
    expect(await page.content(), path).not.toMatch(forbidden);
  }
});

test("an unknown address gives a real 404", async ({ request }) => {
  expect((await request.get("/this-page-does-not-exist")).status()).toBe(404);
  expect((await request.get("/services/oven-repair")).status()).toBe(404);
});

for (const [path, service] of [
  ["/services/ac-repair", "AC repair"],
  ["/services/ac-installation", "AC installation"],
  ["/services/fridge-repair", "Fridge repair"],
  ["/services/washing-machine-repair", "Washing machine repair"],
  ["/services/annual-service-contracts", "Annual service contracts"],
] as const) {
  test(`"Request a repair" on ${path} already knows the service`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole("banner").getByRole("link", { name: "Request a repair" }).click();
    const request = page.getByRole("region", { name: "Your repair request" });
    await expect(request.getByRole("heading")).toBeInViewport();
    await expect(request.getByRole("definition")).toHaveText(service);
  });
}

test("the map loads only when asked for", async ({ page }) => {
  await page.route("https://www.google.com/**", (route) => route.fulfill({ body: "map" }));
  await page.goto("/contact");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "Show the map" }).click();
  await expect(page.locator("iframe")).toHaveAttribute("src", /google\.com\/maps/);
});

test("placeholders stay out of production", async ({ page }) => {
  test.skip(!process.env.BASE_URL, "Development shows them on purpose");
  await page.goto("/");
  await expect(page.getByText(/sample review/i)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Reviews on Google" })).toHaveCount(0);
  await page.goto("/contact");
  await expect(page.getByText("Working hours")).toHaveCount(0);
  await expect(page.getByText("Address", { exact: true })).toHaveCount(0);
});
