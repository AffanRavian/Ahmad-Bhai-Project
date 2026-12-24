import { expect, it } from "vitest";
import { buildRequestEmail } from "./request-email";

const email = buildRequestEmail(
  {
    name: `<img src=x onerror="alert(1)">`,
    phone: "+966512345678",
    service: "not-sure",
    area: "other",
    otherArea: "Al Hamra & 'co'",
    problem: "Line one\nLine two",
    preferredTime: "",
  },
  new Date("2026-01-05T09:30:00Z"),
);

it("escapes everything the visitor typed", () => {
  expect(email.html).not.toContain("<img");
  expect(email.html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
  expect(email.html).toContain("Al Hamra &amp; &#39;co&#39;");
  expect(email.html).toContain("Line one<br>Line two");
});

it("keeps the visitor's words out of the subject and shows Jeddah time", () => {
  expect(email.subject).toMatch(/^Repair request: I'm not sure \(5 Jan 2026, 12:30:00\)$/);
});

it("leaves out the preferred time when there is none", () => {
  expect(email.text).not.toContain("Preferred time");
  expect(email.text).toContain("Phone: +966 51 234 5678\n");
});
