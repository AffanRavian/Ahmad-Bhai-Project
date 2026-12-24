import { expect, it } from "vitest";
import { readClientAddress, UNKNOWN_VISITOR } from "./client-address";

it("uses the entry our own proxy added, whatever the visitor put before it", () => {
  expect(readClientAddress("203.0.113.7", 1)).toBe("203.0.113.7");
  expect(readClientAddress("1.1.1.1, 2.2.2.2, 203.0.113.7", 1)).toBe("203.0.113.7");
  expect(readClientAddress("1.1.1.1, 203.0.113.7, 10.0.0.2", 2)).toBe("203.0.113.7");
});

it("puts visitors it cannot identify into one shared group", () => {
  expect(readClientAddress("203.0.113.7", 0)).toBe(UNKNOWN_VISITOR);
  expect(readClientAddress("203.0.113.7", 2)).toBe(UNKNOWN_VISITOR);
  expect(readClientAddress(null, 1)).toBe(UNKNOWN_VISITOR);
  expect(readClientAddress("made-up", 1)).toBe(UNKNOWN_VISITOR);
});

it("counts one IPv6 connection as one visitor", () => {
  const network = "2001:db8:1:2::/64";
  expect(readClientAddress("2001:db8:1:2:aaaa::1", 1)).toBe(network);
  expect(readClientAddress("2001:0DB8:1:2:ffff:0:0:9", 1)).toBe(network);
  expect(readClientAddress("2001:db8::1", 1)).toBe("2001:db8:0:0::/64");
  expect(readClientAddress("::ffff:203.0.113.7", 1)).toBe("203.0.113.7");
});
