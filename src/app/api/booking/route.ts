import type { BookingResponse } from "@/features/booking/booking-response";
import { checkRequest } from "@/features/booking/request-schema";
import { readClientAddress } from "@/features/booking/server/client-address";
import { describeMailError, sendEmail } from "@/features/booking/server/mailer";
import { createRateLimiter } from "@/features/booking/server/rate-limiter";
import { readJson } from "@/features/booking/server/read-json";
import { buildRequestEmail } from "@/features/booking/server/request-email";
import { createSendOnce } from "@/features/booking/server/send-once";
import { isTrapped } from "@/features/booking/trap";
import { readServerEnv } from "@/lib/env";

/** The visitor should not wait longer than this, even if the mail server is only slow. */
const MAX_WAIT_MS = 20_000;

const isAllowed = createRateLimiter();
const sendOnce = createSendOnce((request) => sendEmail(buildRequestEmail(request)));

const respond = (status: number, body: BookingResponse) => Response.json(body, { status });

export async function POST(httpRequest: Request) {
  const values = await readJson(httpRequest);
  // The same answer as a failed email, so a person caught by mistake is told to call instead.
  if (values === undefined || isTrapped(values)) return respond(400, { status: "failed" });

  const checked = checkRequest(values);
  if (!checked.isValid) return respond(400, { status: "invalid", errors: checked.errors });

  let sending = sendOnce.find(checked.request);
  if (!sending) {
    const visitor = readClientAddress(
      httpRequest.headers.get("x-forwarded-for"),
      readServerEnv().TRUSTED_PROXY_COUNT,
    );
    if (!isAllowed(visitor)) return respond(429, { status: "limited" });
    sending = sendOnce.start(checked.request);
  }

  try {
    await Promise.race([sending, failAfter(MAX_WAIT_MS)]);
    return respond(200, { status: "sent" });
  } catch (error) {
    console.error(`Booking email failed: ${describeMailError(error)}`);
    return respond(502, { status: "failed" });
  }
}

function failAfter(ms: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(Object.assign(new Error("Too slow"), { code: "SLOW" })), ms).unref();
  });
}
