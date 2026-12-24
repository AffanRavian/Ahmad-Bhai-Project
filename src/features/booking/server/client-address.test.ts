import { expect, it } from "vitest";
import { readClientAddress } from "./client-address";

it("uses the entry our own proxy added, whatever the visitor put before it", () => {
  expect(readClientAddress("203.0.113.7", 1)).toBe("203.0.113.7");
  expect(readClientAddress("1.1.1.1, 2.2.2.2, 203.0.113.7", 1)).toBe("203.0.113.7");
  expect(readClientAddress("1.1.1.1, 203.0.113.7, 10.0.0.2", 2)).toBe("203.0.113.7");
});

it("does not guess when the count is wrong or the address is missing", () => {
  expect(readClientAddress("203.0.113.7", 0)).toBeUndefined();
  expect(readClientAddress("203.0.113.7", 2)).toBeUndefined();
  expect(readClientAddress(null, 1)).toBeUndefined();
  expect(readClientAddress("made-up", 1)).toBeUndefined();
});

it.each([
  "172.18.0.1",
  "10.0.0.2",
  "192.168.1.5",
  "127.0.0.1",
  "::ffff:172.18.0.1",
  "::1",
  "fd00::1",
])("does not mistake the internal address %s for a visitor", (address) =>
  expect(readClientAddress(`203.0.113.7, ${address}`, 1)).toBeUndefined(),
);

it("counts one IPv6 connection as one visitor", () => {
  const network = "2001:db8:1:2::/64";
  expect(readClientAddress("2001:db8:1:2:aaaa::1", 1)).toBe(network);
  expect(readClientAddress("2001:0DB8:1:2:ffff:0:0:9", 1)).toBe(network);
  expect(readClientAddress("2001:db8::1", 1)).toBe("2001:db8:0:0::/64");
  expect(readClientAddress("::ffff:203.0.113.7", 1)).toBe("203.0.113.7");
});
