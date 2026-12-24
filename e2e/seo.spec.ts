import { expect, test } from "@playwright/test";
import { pages } from "./pages";

const realPages = pages.slice(0, -1);

test("every page has its own title, description, address and social image", async ({
  page,
  request,
}) => {
  const seen: string[] = [];
  for (const path of realPages) {
    await page.goto(path);
    const content = (selector: string) => page.locator(selector).getAttribute("content");
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);

    const image = (await content('meta[property="og:image"]'))!;
    const response = await request.get(new URL(image).pathname);
    expect(response.headers()["content-type"], image).toBe("image/png");

    const description = (await content('meta[name="description"]'))!;
    expect(description.length, path).toBeGreaterThan(50);
    expect(description.length, path).toBeLessThanOrEqual(170);
    seen.push(await page.title(), description, canonical!, image);
  }
  expect(new Set(seen).size).toBe(seen.length);
});

test("the sitemap lists exactly the real pages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url!).pathname);
  expect(paths.sort()).toEqual([...realPages].sort());
});

test("the site stays hidden from search engines until it is ready", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).not.toContain("Sitemap");
});

test("the data for search engines holds no placeholder and no rating", async ({ page }) => {
  for (const path of realPages) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((block) => (JSON.parse(block) as { "@type": string })["@type"]);
    expect(types, path).toEqual([
      "HomeAndConstructionBusiness",
      ...(/^\/services\/./.test(path) ? ["Service"] : []),
      ...(path === "/" ? [] : ["BreadcrumbList"]),
    ]);
    expect(blocks.join(), path).not.toMatch(/500000000|hello@|"address"|review|rating/i);
  }
});
