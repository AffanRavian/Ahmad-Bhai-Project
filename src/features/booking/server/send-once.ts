import { createHash } from "node:crypto";
import type { RepairRequest } from "../request-schema";

const KEEP_MS = 10 * 60_000;

/** The visitor should not wait longer than this, even if the mail server is only slow. */
const MAX_WAIT_MS = 20_000;

/**
 * Two identical requests within ten minutes give one email. The second one waits for the first
 * and gets the same result. Only a hash is kept, never the details themselves.
 *
 * A failed or timed-out request is forgotten at once, so trying again really sends again. If the
 * mail server accepts a timed-out email after all, it is remembered from then on.
 */
export function createSendOnce(
  send: (request: RepairRequest) => Promise<void>,
  maxWaitMs = MAX_WAIT_MS,
) {
  const recent = new Map<string, Promise<void>>();

  // Compares first, because a newer attempt may have taken the place of this one.
  const forget = (key: string, result: Promise<void>) => {
    if (recent.get(key) === result) recent.delete(key);
  };
  const remember = (key: string, result: Promise<void>) => {
    recent.set(key, result);
    setTimeout(() => forget(key, result), KEEP_MS).unref();
  };

  return {
    find: (request: RepairRequest) => recent.get(keyOf(request)),
    start(request: RepairRequest): Promise<void> {
      const key = keyOf(request);
      const sending = send(request);
      const result = Promise.race([sending, failAfter(maxWaitMs)]);
      remember(key, result);
      result.catch(() => forget(key, result));
      sending.then(
        () => remember(key, sending),
        () => {},
      );
      return result;
    },
  };
}

function failAfter(ms: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(Object.assign(new Error("Too slow"), { code: "SLOW" })), ms).unref();
  });
}

function keyOf(request: RepairRequest): string {
  return createHash("sha256").update(JSON.stringify(request)).digest("hex");
}
