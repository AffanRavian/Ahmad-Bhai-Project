import { BlockList, isIP } from "node:net";

/** Addresses that only exist inside a network: a proxy of ours or Docker, never a visitor. */
const internal = new BlockList();
internal.addSubnet("10.0.0.0", 8);
internal.addSubnet("100.64.0.0", 10);
internal.addSubnet("127.0.0.0", 8);
internal.addSubnet("169.254.0.0", 16);
internal.addSubnet("172.16.0.0", 12);
internal.addSubnet("192.168.0.0", 16);
internal.addAddress("::1", "ipv6");
internal.addSubnet("fc00::", 7, "ipv6");
internal.addSubnet("fe80::", 10, "ipv6");

/**
 * Each proxy adds the address it received the request from to the END of X-Forwarded-For.
 * Anything before that came with the request, so the visitor may have made it up. Counting back
 * by the number of our own proxies lands on the entry that our outermost proxy wrote.
 *
 * Returns undefined when that gives no usable address, which usually means the count is wrong.
 */
export function readClientAddress(
  forwardedFor: string | null,
  trustedProxies: number,
): string | undefined {
  if (trustedProxies < 1) return undefined;
  const entry = forwardedFor?.split(",").at(-trustedProxies)?.trim() ?? "";
  const address = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(entry)?.[1] ?? entry;
  switch (isIP(address)) {
    case 4:
      return internal.check(address) ? undefined : address;
    case 6:
      return internal.check(address, "ipv6") ? undefined : networkOf(address);
    default:
      return undefined;
  }
}

/** One home connection owns a whole /64 of IPv6 addresses, so all of them count as one visitor. */
function networkOf(address: string): string {
  const [start = "", end] = address.split("%")[0]!.toLowerCase().split("::");
  const head = start.split(":").filter(Boolean);
  const tail = end?.split(":").filter(Boolean) ?? [];
  const zeros = Array<string>(Math.max(0, 8 - head.length - tail.length)).fill("0");
  const groups = [...head, ...zeros, ...tail].slice(0, 4);
  return `${groups.map((group) => parseInt(group, 16).toString(16)).join(":")}::/64`;
}
