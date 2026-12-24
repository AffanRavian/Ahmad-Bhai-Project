import { createHash } from "node:crypto";
import type { RepairRequest } from "../request-schema";

const KEEP_MS = 10 * 60_000;

/**
 * Two identical requests within ten minutes give one email. The second one waits for the first
 * and gets the same result. A failed request is forgotten at once, so trying again works.
 * Only a hash is kept, never the details themselves.
 */
export function createSendOnce(send: (request: RepairRequest) => Promise<void>) {
  const recent = new Map<string, Promise<void>>();

  return {
    find: (request: RepairRequest) => recent.get(keyOf(request)),
    start(request: RepairRequest): Promise<void> {
      const key = keyOf(request);
      const sending = send(request);
      recent.set(key, sending);
      setTimeout(() => recent.delete(key), KEEP_MS).unref();
      sending.catch(() => recent.delete(key));
      return sending;
    },
  };
}

function keyOf(request: RepairRequest): string {
  return createHash("sha256").update(JSON.stringify(request)).digest("hex");
}
