const MINUTE = 60_000;

export const rateLimits = {
  perVisitor: { max: 5, windowMs: 10 * MINUTE },
  /** Protects the inbox when many addresses are used at once. */
  total: { max: 60, windowMs: 60 * MINUTE },
};

/**
 * Remembers recent requests in memory, for one hour at most. That suits this site because it runs
 * as a single process. Several copies of the server would each keep their own count.
 */
export function createRateLimiter({ perVisitor, total } = rateLimits) {
  const recent = new Set<{ visitor: string; time: number }>();

  /** Returns false when the request is over a limit. Refused requests are not counted. */
  return function allow(visitor: string): boolean {
    const time = Date.now();
    const own = [...recent].filter(
      (item) => item.visitor === visitor && time - item.time < perVisitor.windowMs,
    );
    if (recent.size >= total.max || own.length >= perVisitor.max) return false;

    const item = { visitor, time };
    recent.add(item);
    setTimeout(() => recent.delete(item), total.windowMs).unref();
    return true;
  };
}
