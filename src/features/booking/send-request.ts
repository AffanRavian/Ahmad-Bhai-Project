import { bookingResponseSchema, type BookingResponse } from "./booking-response";

/** Longer than the server waits for the mail server, so the server normally answers first. */
const TIMEOUT_MS = 25_000;

/** Anything other than a clear "sent" counts as a failure, including no connection at all. */
export async function sendRequest(values: Record<string, unknown>): Promise<BookingResponse> {
  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return bookingResponseSchema.parse(await response.json());
  } catch {
    return { status: "failed" };
  }
}
