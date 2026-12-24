import { describe, expect, it } from "vitest";
import { readMailEnv, readSiteEnv } from "./env";

const mail = {
  SMTP_HOST: "smtp.example.com",
  SMTP_PORT: "587",
  MAIL_FROM: "website@example.com",
  BOOKING_EMAIL_TO: "hello@example.com",
};

describe("readSiteEnv", () => {
  it("keeps the site out of search engines unless told otherwise", () => {
    const base = { SITE_URL: "https://example.com" };
    expect(readSiteEnv(base).SITE_INDEXABLE).toBe(false);
    expect(readSiteEnv({ ...base, SITE_INDEXABLE: "" }).SITE_INDEXABLE).toBe(false);
    expect(readSiteEnv({ ...base, SITE_INDEXABLE: "true" }).SITE_INDEXABLE).toBe(true);
  });

  it("rejects a missing address, a trailing slash and an unclear flag", () => {
    expect(() => readSiteEnv({})).toThrow(/SITE_URL/);
    expect(() => readSiteEnv({ SITE_URL: "https://example.com/" })).toThrow(/slash/);
    expect(() => readSiteEnv({ SITE_URL: "https://example.com", SITE_INDEXABLE: "yes" })).toThrow(
      /SITE_INDEXABLE/,
    );
  });
});

describe("readMailEnv", () => {
  it("accepts a server without a login and converts the port", () => {
    const env = readMailEnv({ ...mail, SMTP_USER: "", SMTP_PASSWORD: "" });
    expect(env.SMTP_PORT).toBe(587);
    expect(env.SMTP_USER).toBeUndefined();
  });

  it("lists every missing variable at once", () => {
    expect(() => readMailEnv({})).toThrow(/SMTP_HOST[\s\S]*SMTP_PORT[\s\S]*BOOKING_EMAIL_TO/);
  });

  it("rejects half a login without printing the secret", () => {
    const read = () => readMailEnv({ ...mail, SMTP_PASSWORD: "hunter2" });
    expect(read).toThrow(/together/);
    expect(read).not.toThrow(/hunter2/);
  });
});
