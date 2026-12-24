import { expect, it } from "vitest";
import { findPlaceholders } from "./find-placeholders";

it("finds marked entries at any depth and ignores confirmed ones", () => {
  const content = {
    name: "Ali Cooling Center",
    phone: { value: "+966500000000", isPlaceholder: true },
    pages: [{ title: "Done" }, { photo: { src: "/a.svg", isPlaceholder: true } }],
  };
  expect(findPlaceholders(content, "business")).toEqual([
    "business.phone",
    "business.pages[1].photo",
  ]);
});
