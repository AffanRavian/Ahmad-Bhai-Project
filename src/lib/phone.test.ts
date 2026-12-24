import { expect, it } from "vitest";
import { callLink, formatPhone, whatsAppLink } from "./phone";

it("formats a Saudi mobile number for reading", () => {
  expect(formatPhone("+966512345678")).toBe("+966 51 234 5678");
});

it("builds links that phones and WhatsApp accept", () => {
  expect(callLink("+966512345678")).toBe("tel:+966512345678");
  expect(whatsAppLink("+966512345678")).toBe("https://wa.me/966512345678");
});
