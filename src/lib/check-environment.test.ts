import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { checkEnvironment } from "./check-environment";

const exit = vi.spyOn(process, "exit").mockImplementation((() => {}) as never);
const log = vi.spyOn(console, "error").mockImplementation(() => {});

beforeEach(() => {
  vi.stubEnv("SITE_URL", "https://example.com");
  vi.stubEnv("SMTP_HOST", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it("keeps the site up and logs the problem when email is not set up", () => {
  checkEnvironment();
  expect(exit).not.toHaveBeenCalled();
  expect(log).toHaveBeenCalledWith(
    expect.stringContaining("booking form"),
    expect.stringContaining("SMTP_HOST"),
  );
});

it("stops the server when the site address is missing", () => {
  vi.stubEnv("SITE_URL", "");
  checkEnvironment();
  expect(exit).toHaveBeenCalledWith(1);
});
