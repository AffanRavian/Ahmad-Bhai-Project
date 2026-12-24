import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { RepairRequest } from "../request-schema";
import { createRateLimiter } from "./rate-limiter";
import { createSendOnce } from "./send-once";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const limits = { perVisitor: { max: 2, windowMs: 1000 }, total: { max: 4, windowMs: 5000 } };

it("limits each visitor on their own, and lets them back in later", () => {
  const isAllowed = createRateLimiter(limits);
  expect([isAllowed("a"), isAllowed("a"), isAllowed("a")]).toEqual([true, true, false]);
  expect(isAllowed("b")).toBe(true);
  vi.advanceTimersByTime(1000);
  expect(isAllowed("a")).toBe(true);
});

it("limits everyone together, and forgets old requests", () => {
  const isAllowed = createRateLimiter(limits);
  expect(["a", "b", "c", "d", "e"].map(isAllowed)).toEqual([true, true, true, true, false]);
  vi.advanceTimersByTime(5000);
  expect(isAllowed("e")).toBe(true);
});

const request: RepairRequest = {
  name: "Test Person",
  phone: "+966512345678",
  service: "ac-repair",
  area: "ash-shati",
  otherArea: "",
  problem: "Warm air",
  preferredTime: "",
};

it("sends the same request once, but not a changed one", async () => {
  const send = vi.fn(async () => {});
  const once = createSendOnce(send);
  expect(once.find(request)).toBeUndefined();
  await once.start(request);
  expect(once.find({ ...request })).toBeDefined();
  expect(once.find({ ...request, problem: "Now it leaks" })).toBeUndefined();
  vi.advanceTimersByTime(10 * 60_000);
  expect(once.find(request)).toBeUndefined();
});

it("allows another try after a failure", async () => {
  const once = createSendOnce(async () => Promise.reject(new Error("no")));
  await expect(once.start(request)).rejects.toThrow("no");
  expect(once.find(request)).toBeUndefined();
});
