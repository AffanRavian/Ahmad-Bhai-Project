import { expect, it } from "vitest";
import { bookingText, limits } from "@/content/booking-form";
import { checkRequest } from "./request-schema";

const valid = {
  name: "Test Person",
  phone: "0512345678",
  service: "ac-repair",
  area: "ash-shati",
  otherArea: "",
  problem: "Warm air",
  preferredTime: "",
};
const errorsFor = (changes: object) => {
  const checked = checkRequest({ ...valid, ...changes });
  return checked.isValid ? {} : checked.errors;
};

it("accepts a request and stores the phone number in one format", () => {
  expect(checkRequest(valid)).toEqual({
    isValid: true,
    request: { ...valid, phone: "+966512345678" },
  });
});

it("reports every problem at once, including the name of another area", () => {
  const errors = errorsFor({ name: " ", phone: "1", service: "", area: "other", problem: "\n" });
  expect(Object.keys(errors).sort()).toEqual(
    ["name", "otherArea", "phone", "problem"].concat("service").sort(),
  );
  expect(errors.otherArea).toBe(bookingText.errors.otherArea.missing);
});

it("gives readable messages when fields are missing altogether", () => {
  const checked = checkRequest({});
  expect(checked.isValid).toBe(false);
  expect(errorsFor({ service: undefined, area: null })).toEqual({
    service: bookingText.errors.service,
    area: bookingText.errors.area,
  });
  expect(checkRequest("text").isValid).toBe(false);
});

it.each(["name", "problem", "preferredTime"] as const)("limits the length of %s", (field) => {
  expect(errorsFor({ [field]: "x".repeat(limits[field]) })).toEqual({});
  expect(Object.keys(errorsFor({ [field]: "x".repeat(limits[field] + 1) }))).toEqual([field]);
});

it("keeps single-line answers on one line and drops characters that break links or emails", () => {
  const checked = checkRequest({
    ...valid,
    name: "Test\r\nBcc: someone@example.com\u0000",
    problem: "Line one\r\nLine two\ud800",
  });
  expect(checked).toMatchObject({
    request: { name: "Test Bcc: someone@example.com", problem: "Line one\nLine two" },
  });
});
