import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { RepairRequest } from "../request-schema";
import { createRateLimiter, createUnknownVisitorWarning } from "./rate-limiter";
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

it("holds visitors it cannot tell apart to the total limit only", () => {
  const isAllowed = createRateLimiter(limits);
  const tries = Array.from({ length: 5 }, () => isAllowed(undefined));
  expect(tries).toEqual([true, true, true, true, false]);
});

it("warns about unknown visitors once an hour", () => {
  const warn = vi.fn();
  const warnUnknownVisitor = createUnknownVisitorWarning(warn);
  warnUnknownVisitor(2);
  warnUnknownVisitor(2);
  expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("TRUSTED_PROXY_COUNT=2"));
  vi.advanceTimersByTime(60 * 60_000);
  warnUnknownVisitor(2);
  expect(warn).toHaveBeenCalledTimes(2);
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

it("really sends again after a clear failure", async () => {
  const send = vi.fn(async () => {}).mockRejectedValueOnce(new Error("no"));
  const once = createSendOnce(send);
  await expect(once.start(request)).rejects.toThrow("no");
  expect(once.find(request)).toBeUndefined();
  await once.start(request);
  expect(send).toHaveBeenCalledTimes(2);
});

it("really sends again after a timeout, without waiting for the first try", async () => {
  const send = vi.fn(async () => {}).mockReturnValueOnce(new Promise(() => {}));
  const once = createSendOnce(send, 1000);
  const first = expect(once.start(request)).rejects.toThrow("Too slow");
  await vi.advanceTimersByTimeAsync(1000);
  await first;
  expect(once.find(request)).toBeUndefined();
  await once.start(request);
  expect(send).toHaveBeenCalledTimes(2);
});

it("reports success without a second email only once a late email was accepted", async () => {
  let accept = () => {};
  const once = createSendOnce(() => new Promise((resolve) => (accept = resolve)), 1000);
  const first = expect(once.start(request)).rejects.toThrow("Too slow");
  await vi.advanceTimersByTimeAsync(1000);
  await first;
  expect(once.find(request)).toBeUndefined();
  accept();
  await vi.advanceTimersByTimeAsync(0);
  await expect(once.find(request)).resolves.toBeUndefined();
});
