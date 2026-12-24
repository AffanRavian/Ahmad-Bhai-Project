import { expect, it, vi } from "vitest";
import { business } from "@/content/business";

vi.stubEnv("SITE_URL", "https://example.com");
const { businessJsonLd, breadcrumbJsonLd } = await import("./structured-data");

const written = (data: unknown) => JSON.parse(JSON.stringify(data)) as Record<string, unknown>;

it("leaves out placeholders", () => {
  const phone = { value: "+966500000000", isPlaceholder: true } as const;
  const data = written(businessJsonLd({ ...business, phone, email: phone, address: phone }));
  expect(data).toMatchObject({ name: "Ali Cooling Center", url: "https://example.com/" });
  expect(data).not.toHaveProperty("telephone");
  expect(data).not.toHaveProperty("email");
  expect(data).not.toHaveProperty("address");
});

it("adds contact details once they are real", () => {
  const phone = { value: "+966512345678" };
  expect(businessJsonLd({ ...business, phone })).toHaveProperty("telephone", "+966512345678");
});

it("numbers the breadcrumbs", () => {
  expect(breadcrumbJsonLd([{ name: "Home", href: "/" }])).toMatchObject({
    itemListElement: [{ position: 1, item: "https://example.com/" }],
  });
});
