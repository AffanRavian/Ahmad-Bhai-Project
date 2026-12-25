import type { BookingResponse } from "@/features/booking/booking-response";
import { checkRequest } from "@/features/booking/request-schema";
import { readClientAddress } from "@/features/booking/server/client-address";
import { describeMailError, sendEmail } from "@/features/booking/server/mailer";
import {
  createRateLimiter,
  createUnknownVisitorWarning,
} from "@/features/booking/server/rate-limiter";
import { readJson } from "@/features/booking/server/read-json";
import { buildRequestEmail } from "@/features/booking/server/request-email";
import { createSendOnce } from "@/features/booking/server/send-once";
import { isTrapped } from "@/features/booking/trap";
import { readServerEnv } from "@/lib/env";

const isAllowed = createRateLimiter();
const warnUnknownVisitor = createUnknownVisitorWarning();
const sendOnce = createSendOnce((request) => sendEmail(buildRequestEmail(request)));

/** Undefined when the email settings are missing or wrong. The log then names each one. */
function readSettings() {
  try {
    return readServerEnv();
  } catch (error) {
    console.error("Booking email failed:", error instanceof Error ? error.message : error);
    return undefined;
  }
}

const respond = (status: number, body: BookingResponse) => Response.json(body, { status });

export async function POST(httpRequest: Request) {
  const values = await readJson(httpRequest);
  // The same answer as a failed email, so a person caught by mistake is told to call instead.
  if (values === undefined || isTrapped(values)) return respond(400, { status: "failed" });

  const checked = checkRequest(values);
  if (!checked.isValid) return respond(400, { status: "invalid", errors: checked.errors });

  let sending = sendOnce.find(checked.request);
  if (!sending) {
    const settings = readSettings();
    // Tells the visitor to call or use WhatsApp, the same as when the mail server is down.
    if (!settings) return respond(502, { status: "failed" });
    const proxies = settings.TRUSTED_PROXY_COUNT;
    const visitor = readClientAddress(httpRequest.headers.get("x-forwarded-for"), proxies);
    if (visitor === undefined) warnUnknownVisitor(proxies);
    if (!isAllowed(visitor)) return respond(429, { status: "limited" });
    sending = sendOnce.start(checked.request);
  }

  try {
    await sending;
    return respond(200, { status: "sent" });
  } catch (error) {
    console.error(`Booking email failed: ${describeMailError(error)}`);
    return respond(502, { status: "failed" });
  }
}
