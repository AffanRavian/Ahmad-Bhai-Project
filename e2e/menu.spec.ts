import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("the mobile menu works by keyboard and gives focus back on Escape", async ({
  page,
  browserName,
}) => {
  test.skip(browserName === "webkit", "WebKit on Windows cannot step through links by keyboard");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.getByRole("navigation", { name: "Main menu" });
  await expect(button).toHaveAttribute("aria-expanded", "false");

  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "Services" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(menu.getByRole("link")).toHaveCount(0);
});

test("the mobile menu closes after choosing a page, tapping outside or tabbing out", async ({
  page,
}) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.getByRole("navigation", { name: "Main menu" });

  await button.click();
  await menu.getByRole("link", { name: "Areas" }).click();
  await expect(page).toHaveURL(/\/areas$/);
  await expect(menu.getByRole("link")).toHaveCount(0);

  await button.click();
  await expect(menu.getByRole("link", { name: "Areas" })).toHaveAttribute("aria-current", "page");
  await page.mouse.click(200, 700);
  await expect(menu.getByRole("link")).toHaveCount(0);

  await button.click();
  await menu.getByRole("link", { name: "Contact" }).focus();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link")).toHaveCount(0);
});
