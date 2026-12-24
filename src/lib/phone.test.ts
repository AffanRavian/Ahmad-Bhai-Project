import { describe, expect, it } from "vitest";
import { callLink, formatPhone, parseSaudiMobile, whatsAppLink } from "./phone";

describe("parseSaudiMobile", () => {
  it.each([
    "0512345678",
    "512345678",
    "+966512345678",
    "966512345678",
    "00966512345678",
    "+966 (0)51 234 5678",
    "051-234-5678",
    "٠٥١٢٣٤٥٦٧٨",
    "\u202a+966 51 234 5678\u202c",
  ])("accepts %s", (typed) => {
    expect(parseSaudiMobile(typed)).toBe("+966512345678");
  });

  it.each([
    "",
    "05123456",
    "05123456789",
    "0112345678",
    "+971501234567",
    "05l2345678",
    "0512345678 or 0598765432",
  ])("refuses %j", (typed) => {
    expect(parseSaudiMobile(typed)).toBeNull();
  });
});

it("formats a Saudi mobile number for reading", () => {
  expect(formatPhone("+966512345678")).toBe("+966 51 234 5678");
});

it("builds links that phones and WhatsApp accept", () => {
  expect(callLink("+966512345678")).toBe("tel:+966512345678");
  expect(whatsAppLink("+966512345678")).toBe("https://wa.me/966512345678");
});

it("carries every character of a message through the WhatsApp link", () => {
  const message = "Leak & noise #2?\n50% + “مكيف” 😀 <b>=</b>";
  const link = new URL(whatsAppLink("+966512345678", message));
  expect([...link.searchParams.keys()]).toEqual(["text"]);
  expect(link.searchParams.get("text")).toBe(message);
  expect(link.hash).toBe("");
});
