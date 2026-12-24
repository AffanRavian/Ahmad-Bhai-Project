import { describe, expect, it } from "vitest";
import { readServerEnv, readSiteEnv } from "./env";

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

describe("readServerEnv", () => {
  it("accepts a server without a login and converts the port", () => {
    const env = readServerEnv({ ...mail, SMTP_USER: "", SMTP_PASSWORD: "" });
    expect(env.SMTP_PORT).toBe(587);
    expect(env.SMTP_USER).toBeUndefined();
  });

  it("trusts no proxy unless told to", () => {
    expect(readServerEnv(mail).TRUSTED_PROXY_COUNT).toBe(0);
    expect(readServerEnv({ ...mail, TRUSTED_PROXY_COUNT: "1" }).TRUSTED_PROXY_COUNT).toBe(1);
    expect(() => readServerEnv({ ...mail, TRUSTED_PROXY_COUNT: "all" })).toThrow(/PROXY_COUNT/);
  });

  it("lists every missing variable at once", () => {
    expect(() => readServerEnv({})).toThrow(/SMTP_HOST[\s\S]*SMTP_PORT[\s\S]*BOOKING_EMAIL_TO/);
  });

  it("rejects half a login without printing the secret", () => {
    const read = () => readServerEnv({ ...mail, SMTP_PASSWORD: "hunter2" });
    expect(read).toThrow(/together/);
    expect(read).not.toThrow(/hunter2/);
  });
});
