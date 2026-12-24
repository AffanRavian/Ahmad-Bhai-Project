import nodemailer from "nodemailer";
import { business } from "@/content/business";
import { readServerEnv } from "@/lib/env";
import type { RequestEmail } from "./request-email";

/** Finishes only when the mail server has accepted the message, and throws in every other case. */
export async function sendEmail(
  email: RequestEmail,
  { env = readServerEnv(), stepTimeoutMs = 8_000 } = {},
): Promise<void> {
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } : undefined,
    // Never send the password over an unencrypted connection.
    requireTLS: !env.SMTP_SECURE && Boolean(env.SMTP_USER),
    dnsTimeout: stepTimeoutMs,
    connectionTimeout: stepTimeoutMs,
    greetingTimeout: stepTimeoutMs,
    socketTimeout: stepTimeoutMs,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  await transport.sendMail({
    ...email,
    from: { name: business.name, address: env.MAIL_FROM },
    to: env.BOOKING_EMAIL_TO,
  });
}

/** Mail servers repeat addresses in their error messages, so only the codes are safe to log. */
export function describeMailError(error: unknown): string {
  const read = (key: string) =>
    typeof error === "object" && error !== null && key in error
      ? String(Reflect.get(error, key))
      : "none";
  return `code ${read("code")}, mail server reply ${read("responseCode")}`;
}
