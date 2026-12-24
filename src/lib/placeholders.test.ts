import { expect, it } from "vitest";
import { canShow } from "./placeholders";

it("shows placeholders in development only, and real content everywhere", () => {
  expect(canShow({ isPlaceholder: true }, true)).toBe(true);
  expect(canShow({ isPlaceholder: true }, false)).toBe(false);
  expect(canShow({}, false)).toBe(true);
});
