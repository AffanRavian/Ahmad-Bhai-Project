const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

const rateLimits = {
  perVisitor: { max: 5, windowMs: 10 * MINUTE },
  /** Protects the inbox when many addresses are used at once. */
  total: { max: 60, windowMs: HOUR },
};

/**
 * Remembers recent requests in memory, for one hour at most. That suits this site because it runs
 * as a single process. Several copies of the server would each keep their own count.
 */
export function createRateLimiter({ perVisitor, total } = rateLimits) {
  const recent = new Set<{ visitor: string | undefined; time: number }>();

  /**
   * Returns false when the request is over a limit. Refused requests are not counted.
   * An unknown visitor only meets the total limit: sharing the small one could block customers.
   */
  return function allow(visitor: string | undefined): boolean {
    const time = Date.now();
    const own = [...recent].filter(
      (item) => item.visitor === visitor && time - item.time < perVisitor.windowMs,
    );
    if (recent.size >= total.max) return false;
    if (visitor !== undefined && own.length >= perVisitor.max) return false;

    const item = { visitor, time };
    recent.add(item);
    setTimeout(() => recent.delete(item), total.windowMs).unref();
    return true;
  };
}

/** Warns at most once an hour, so a busy day cannot fill the log. */
export function createUnknownVisitorWarning(warn: (message: string) => void = console.warn) {
  let lastWarning = -Infinity;
  return function warnUnknownVisitor(trustedProxies: number) {
    if (Date.now() - lastWarning < HOUR) return;
    lastWarning = Date.now();
    warn(
      `Request limit: visitors cannot be told apart with TRUSTED_PROXY_COUNT=${trustedProxies}, ` +
        "so only the hourly total applies. See “Check the request limit” in the README.",
    );
  };
}
