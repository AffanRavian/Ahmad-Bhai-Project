import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test("the security policy blocks nothing the site needs", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (/content security policy|hydrat/i.test(message.text())) problems.push(message.text());
  });
  for (const path of pages) await page.goto(path, { waitUntil: "networkidle" });
  expect(problems).toEqual([]);
});

test("each visit gets a new code, and only scripts that carry it may run", async ({
  page,
  request,
}) => {
  const policies = await Promise.all(
    [1, 2].map(async () => (await request.get("/")).headers()["content-security-policy"]),
  );
  expect(policies[0]).not.toBe(policies[1]);
  expect(policies[0]).not.toMatch(/script-src[^;]*unsafe-inline/);

  await page.goto("/");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "document.title = 'injected'";
    document.body.append(script);
    const image = document.createElement("div");
    image.innerHTML = "<img src='data:,' onerror=\"document.title = 'injected'\">";
    document.body.append(image);
  });
  await page.waitForTimeout(300);
  await expect(page).not.toHaveTitle("injected");
});

test("the map also loads for visitors who arrive through a link", async ({ page }) => {
  await page.route("https://www.google.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Fake map</p>" }),
  );
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Contact" }).click();
  await page.getByRole("button", { name: "Show the map" }).click();
  await expect(page.frameLocator("iframe").getByText("Fake map")).toBeVisible();
});
