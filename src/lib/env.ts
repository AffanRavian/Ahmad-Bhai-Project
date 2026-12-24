import { z } from "zod";

type EnvSource = Record<string, string | undefined>;

const flag = z.enum(["true", "false"]).transform((value) => value === "true");

/** Fixed when the site is built (see next.config.ts), so a change needs a rebuild. */
const siteSchema = z.object({
  SITE_URL: z
    .url({ protocol: /^https?$/ })
    .refine((value) => !value.endsWith("/"), "must not end with a slash"),
  SITE_INDEXABLE: flag.default(false),
});

/** Read by the running server, so a change only needs a restart. */
const serverSchema = z
  .object({
    SMTP_HOST: z.string(),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535),
    SMTP_SECURE: flag.default(false),
    SMTP_USER: z.string().optional(),
    SMTP_PASSWORD: z.string().optional(),
    MAIL_FROM: z.email(),
    BOOKING_EMAIL_TO: z.email(),
    /** 0 means visitors cannot be told apart, so only the hourly total limit applies. See client-address.ts. */
    TRUSTED_PROXY_COUNT: z.coerce.number().int().min(0).max(10).default(0),
  })
  .refine((env) => Boolean(env.SMTP_USER) === Boolean(env.SMTP_PASSWORD), {
    path: ["SMTP_USER"],
    message: "set SMTP_USER and SMTP_PASSWORD together, or leave both empty",
  });

/** Names each bad variable, and never prints its value because it may be a secret. */
function parseEnv<Schema extends z.ZodType>(schema: Schema, source: EnvSource): z.output<Schema> {
  // Docker Compose passes unset variables as empty strings.
  const present = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ""));
  const result = schema.safeParse(present);
  if (result.success) return result.data;

  const problems = result.error.issues.map(
    (issue) => `  - ${issue.path.join(".")}: ${issue.message}`,
  );
  throw new Error(
    `Invalid environment variables:\n${problems.join("\n")}\nSee .env.example for the full list.`,
  );
}

/** Next.js replaces these two by name during the build, so each has to be written out. */
const builtIn = () => ({
  SITE_URL: process.env.SITE_URL,
  SITE_INDEXABLE: process.env.SITE_INDEXABLE,
});

export function readSiteEnv(source: EnvSource = builtIn()) {
  return parseEnv(siteSchema, source);
}

export function readServerEnv(source: EnvSource = process.env) {
  return parseEnv(serverSchema, source);
}
