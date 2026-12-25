import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { pages } from "./pages";

const STANDARD = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

async function expectNoProblems(page: Page, state: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(STANDARD).analyze();
  const problems = violations.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target)}`);
  expect(problems, state).toEqual([]);
}

const form = (page: Page) => page.getByRole("region", { name: "Request a repair" });

async function fillForm(page: Page) {
  await form(page).getByLabel("Your name").fill("Test Person");
  await form(page).getByLabel("Saudi mobile number").fill("0512345678");
  await form(page).getByLabel("Area in Jeddah").selectOption("Other");
  await form(page).getByLabel("Name of your area").fill("Al Hamra");
  await form(page).getByLabel("What is the problem?").fill("Warm air");
}

for (const width of [390, 1440]) {
  test.describe(`automatic WCAG 2.2 AA check at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    for (const path of pages) {
      test(path, async ({ page }) => {
        await page.goto(path);
        await expectNoProblems(page, path);
      });
    }

    test("every step of the picker and the open menu", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: /^AC/ }).click();
      await expectNoProblems(page, "picker, step 2");
      await page.getByRole("button", { name: "Leaking water" }).click();
      await expectNoProblems(page, "picker, step 3");
      if (width >= 1024) return;
      await page.getByRole("button", { name: "Menu" }).click();
      await expectNoProblems(page, "menu");
    });

    test("every state of the booking form", async ({ page }) => {
      test.slow(); // Eight checks in one test.
      let answer: (status: string) => Promise<void> = async () => {};
      await page.route("**/api/booking", (route) => {
        answer = (status) => route.fulfill({ json: { status } });
      });
      const submit = form(page).getByRole("button", { name: /^Send/ });
      await page.goto("/services/ac-repair");

      await submit.click();
      await expect(form(page).getByLabel("Your name")).toBeFocused();
      await expectNoProblems(page, "errors");

      await fillForm(page);
      for (const [status, heading] of [
        ["failed", /couldn't confirm/],
        ["limited", "Your request was not sent"],
        ["sent", "Your request has been sent"],
      ] as const) {
        const asked = page.waitForRequest("**/api/booking");
        await submit.click();
        await asked;
        await expect(submit).toHaveText("Sending…");
        await expectNoProblems(page, `sending, then ${status}`);
        await answer(status);
        await expect(form(page).getByRole("heading", { name: heading })).toBeFocused();
        await expectNoProblems(page, status);
      }
    });
  });
}

test("the whole form works with the keyboard alone", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit on Windows cannot step through links by keyboard");
  await page.route("**/api/booking", (route) => route.fulfill({ json: { status: "sent" } }));
  await page.goto("/contact");
  const { keyboard } = page;

  await keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const name = form(page).getByLabel("Your name");
  for (let count = 0; count < 20; count++) {
    if (await name.evaluate((element) => element === document.activeElement)) break;
    await keyboard.press("Tab");
  }
  await expect(name).toBeFocused();
  await keyboard.type("Test Person");
  await keyboard.press("Tab");
  await keyboard.type("0512345678");
  await keyboard.press("Tab");
  await keyboard.type("Fridge");
  await keyboard.press("Tab");
  await keyboard.type("Other");
  await keyboard.press("Tab");
  await keyboard.type("Al Hamra");
  await keyboard.press("Tab");
  await keyboard.type("Not cooling");
  await keyboard.press("Tab");
  await keyboard.press("Tab");
  await expect(form(page).getByRole("button", { name: "Send request" })).toBeFocused();
  await keyboard.press("Enter");
  await expect(form(page).getByRole("heading", { level: 3 })).toBeFocused();
  await expect(form(page)).toContainText("+966 51 234 5678");
});

test("keyboard focus is always visible and never hidden behind the bars", async ({
  page,
  browserName,
}) => {
  test.skip(browserName === "webkit", "WebKit on Windows cannot step through links by keyboard");
  await page.setViewportSize({ width: 390, height: 700 });
  for (const path of ["/", "/services/ac-repair", "/contact"]) {
    await page.goto(path);
    const seen = new Set<string>();
    for (let count = 0; count < 80; count++) {
      await page.keyboard.press("Tab");
      const focus = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return undefined;
        const box = element.getBoundingClientRect();
        const top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
        return {
          name: `${element.tagName} ${element.textContent.trim().slice(0, 40)} ${element.id}`,
          isVisible: element.contains(top) || Boolean(top?.contains(element)),
          outline: getComputedStyle(element).outlineStyle,
        };
      });
      if (!focus) break;
      seen.add(focus.name);
      expect(focus, path).toMatchObject({ isVisible: true, outline: "solid" });
    }
    expect(seen.size, path).toBeGreaterThan(15);
  }
});

// WCAG 1.4.10 asks for 320px, which is also what a 1280px window has left at 400% zoom.
// A 720px window is what a 1440px window has left at 200% zoom.
for (const width of [320, 720]) {
  test(`nothing is cut off at ${width}px`, async ({ page }) => {
    for (const path of pages) {
      await page.setViewportSize({ width, height: 450 });
      await page.goto(path);
      const { overflow, clipped } = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        clipped: [
          ...document.querySelectorAll("a, button, label, p, h1, h2, h3, li, dt, dd, th, td"),
        ]
          .filter((element) => !element.closest(".sr-only"))
          .filter((element) => element.scrollWidth > element.clientWidth + 1)
          // Links inside a line of text have no width of their own.
          .filter((element) => getComputedStyle(element).display !== "inline")
          .map((element) => `${element.tagName}: ${element.textContent}`),
      }));
      expect(overflow, path).toBe(0);
      expect(clipped, path).toEqual([]);
    }
  });
}

test("the hero text moves only for visitors who have not asked for less motion", async ({
  page,
}) => {
  const animations = () =>
    page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSAnimation).length);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await animations()).toBe(0);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    "auto",
  );

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  expect(await animations()).toBeGreaterThan(0);
});
