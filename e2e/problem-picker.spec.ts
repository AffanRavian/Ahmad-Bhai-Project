import { expect, test } from "@playwright/test";

test("carries the answers to the booking form with the keyboard alone", async ({
  page,
  browserName,
}) => {
  test.skip(browserName === "webkit", "WebKit on Windows cannot step through links by keyboard");
  await page.goto("/");
  const main = page.getByRole("main");

  await main.getByRole("button", { name: /^AC/ }).focus();
  await page.keyboard.press("Enter");
  const question = main.getByRole("heading", { name: "What is it doing?" });
  await expect(question).toBeFocused();
  await expect(question).toHaveAccessibleDescription("Step 2 of 3");

  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(main.getByRole("button", { name: "Leaking water" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(main.getByRole("heading", { name: "Thanks, that helps" })).toBeFocused();

  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  const request = main.getByRole("region", { name: "Request a repair" });
  await expect(request.getByRole("heading")).toBeFocused();
  await expect(request.getByLabel("Service")).toHaveValue("ac-repair");
  await expect(request.getByLabel("What is the problem?")).toHaveValue("Leaking water");
});

test("keeps the answers selected when going back", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Fridge" }).click();
  await page.getByRole("button", { name: "Not cooling" }).click();

  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("button", { name: "Not cooling" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("button", { name: "Fridge" })).toHaveAttribute(
    "aria-current",
    "true",
  );

  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Fridge: Not cooling")).toBeVisible();
});

// 664px is what an iPhone with a 390 by 844 screen has left once Safari shows its toolbars.
test("shows the essentials on a phone without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/");
  const main = page.getByRole("main");
  const bar = page.getByRole("navigation", { name: "Contact us" });
  const barTop = (await bar.boundingBox())!.y;

  for (const item of [
    main.getByRole("heading", { level: 1 }),
    main.getByRole("heading", { name: "What needs fixing?" }),
    ...(await main.getByRole("list", { name: "What needs fixing?" }).getByRole("button").all()),
  ]) {
    const box = (await item.boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(barTop);
  }
  // The AC in the photo shows in the gap between the text and the picker.
  const textEnd = (await main.getByText("AC blowing warm air?").boundingBox())!;
  const picker = (await page.locator(".glass").filter({ hasText: "Step 1 of 3" }).boundingBox())!;
  expect(picker.y - textEnd.y - textEnd.height).toBeGreaterThanOrEqual(40);
  await expect(bar.getByRole("link", { name: "Call" })).toBeInViewport({ ratio: 1 });
  await expect(bar.getByRole("link", { name: "WhatsApp" })).toBeInViewport({ ratio: 1 });
});

test("fits a 320px window", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test("the curve under the hero reaches both sides of the window", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 639, 640, 768, 1023, 1024, 1280, 1440, 1920, 2560, 3840]) {
    await page.setViewportSize({ width, height: 900 });
    const curve = await page
      .getByTestId("hero-curve")
      .locator("path")
      .evaluate((path) => {
        const { left, right } = path.getBoundingClientRect();
        return { left, right };
      });
    expect(curve.left, `left side at ${width}px`).toBeLessThanOrEqual(0);
    expect(curve.right, `right side at ${width}px`).toBeGreaterThanOrEqual(width);
  }
});

test("shows the facts that used to stand in the hero", async ({ page }) => {
  await page.goto("/");
  const facts = page.getByRole("list", { name: "About us in short" }).getByRole("listitem");
  await expect(facts).toHaveText([
    /15\+ years of experience/,
    /All brands/,
    /3 areas of Jeddah/,
    /Call, WhatsApp or online/,
  ]);
});

for (const [choice, problem] of [
  ["Warm air", "Blowing warm or weak air"],
  ["Leaking water", "Leaking water"],
  ["Strange noise", "Making a noise"],
  ["Won't start", "Not turning on"],
] as const) {
  test(`"${choice}" opens the request form with the problem filled in`, async ({ page }) => {
    await page.goto("/");
    const section = page.getByRole("region", { name: "What is your AC doing?" });
    await section.getByRole("link", { name: choice }).click();
    const request = page.getByRole("region", { name: "Request a repair" });
    await expect(request.getByRole("heading")).toBeInViewport();
    await expect(request.getByRole("heading")).toBeFocused();
    await expect(request.getByLabel("Service")).toHaveValue("ac-repair");
    await expect(request.getByLabel("What is the problem?")).toHaveValue(problem);
  });
}

test("the whole service card is one link", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("article").filter({ hasText: "Fridge repair" });
  await card.getByRole("img").click({ position: { x: 20, y: 20 }, force: true });
  await expect(page).toHaveURL(/\/services\/fridge-repair$/);
});
