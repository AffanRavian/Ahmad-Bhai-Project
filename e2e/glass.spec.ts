import { expect, test, type Page } from "@playwright/test";

const surfaces = (page: Page) => ({
  header: page.getByRole("banner"),
  "mobile bar": page.getByRole("navigation", { name: "Contact us" }),
  picker: page.locator(".glass").filter({ has: page.getByText("What needs fixing?") }),
  "booking form": page.locator(".glass").filter({ has: page.getByLabel("Your name") }),
});

const styleOf = (element: Element) => {
  const { backgroundColor, backdropFilter } = getComputedStyle(element);
  return { backgroundColor, backdropFilter };
};

test("glass blurs what is behind it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const [name, surface] of Object.entries(surfaces(page))) {
    const { backgroundColor, backdropFilter } = await surface.evaluate(styleOf);
    expect(backdropFilter, name).toBe("blur(10px)");
    expect(backgroundColor, name).toMatch(/0\.7\)$/);
  }
});

test("glass turns solid for visitors who ask for less transparency", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Only Chromium can imitate this setting");
  await page.setViewportSize({ width: 390, height: 844 });
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
  });
  await page.goto("/");
  for (const [name, surface] of Object.entries(surfaces(page))) {
    const style = await surface.evaluate(styleOf);
    expect(style, name).toEqual({ backgroundColor: "rgb(255, 255, 255)", backdropFilter: "none" });
  }
});

test("glass turns solid in a browser without blur", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // Makes the support check in the stylesheet fail, as it does in such a browser.
  await page.route("**/*.css", async (route) => {
    const response = await route.fetch();
    const css = await response.text();
    expect(css).toMatch(/@supports[^{]*backdrop-filter/);
    const body = css.replace(/@supports[^{]*backdrop-filter[^{]*\{/g, "@supports (unknown: 1) {");
    await route.fulfill({ response, body });
  });
  await page.goto("/");
  for (const [name, surface] of Object.entries(surfaces(page))) {
    const { backgroundColor } = await surface.evaluate(styleOf);
    expect(backgroundColor, name).toBe("rgb(255, 255, 255)");
  }
});
