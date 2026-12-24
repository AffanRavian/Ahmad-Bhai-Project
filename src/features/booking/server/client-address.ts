import { isIP } from "node:net";

/** Visitors we cannot tell apart share one allowance, which is stricter, never looser. */
export const UNKNOWN_VISITOR = "unknown";

/**
 * Each proxy adds the address it received the request from to the END of X-Forwarded-For.
 * Anything before that came with the request, so the visitor may have made it up. Counting back
 * by the number of our own proxies lands on the entry that our outermost proxy wrote.
 */
export function readClientAddress(forwardedFor: string | null, trustedProxies: number): string {
  if (trustedProxies < 1) return UNKNOWN_VISITOR;
  const address = forwardedFor?.split(",").at(-trustedProxies)?.trim() ?? "";
  switch (isIP(address)) {
    case 4:
      return address;
    case 6:
      return networkOf(address);
    default:
      return UNKNOWN_VISITOR;
  }
}

/** One home connection owns a whole /64 of IPv6 addresses, so all of them count as one visitor. */
function networkOf(address: string): string {
  const mappedV4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(address)?.[1];
  if (mappedV4) return mappedV4;

  const [start = "", end] = address.split("%")[0]!.toLowerCase().split("::");
  const head = start.split(":").filter(Boolean);
  const tail = end?.split(":").filter(Boolean) ?? [];
  const zeros = Array<string>(Math.max(0, 8 - head.length - tail.length)).fill("0");
  const groups = [...head, ...zeros, ...tail].slice(0, 4);
  return `${groups.map((group) => parseInt(group, 16).toString(16)).join(":")}::/64`;
}
