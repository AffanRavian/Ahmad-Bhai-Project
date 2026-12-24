import { createServer, type AddressInfo, type Server, type Socket } from "node:net";
import { afterEach, expect, it } from "vitest";
import { readServerEnv } from "@/lib/env";
import type { RepairRequest } from "../request-schema";
import { describeMailError, sendEmail } from "./mailer";
import { buildRequestEmail } from "./request-email";
import { createSendOnce } from "./send-once";

let server: Server;
const sockets = new Set<Socket>();
afterEach(() => {
  sockets.forEach((socket) => socket.destroy());
  server.close();
});

async function startServer(onConnection: (socket: Socket) => void) {
  server = createServer((socket) => {
    sockets.add(socket);
    onConnection(socket);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return readServerEnv({
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: String((server.address() as AddressInfo).port),
    MAIL_FROM: "website@example.com",
    BOOKING_EMAIL_TO: "private@example.com",
  });
}

const email = { subject: "Test", text: "Test", html: "Test" };

it("gives up on a mail server that never answers", async () => {
  const env = await startServer(() => {});
  await expect(sendEmail(email, { env, stepTimeoutMs: 200 })).rejects.toThrow();
});

it("fails when the mail server refuses the message, and logs no address", async () => {
  const env = await startServer((socket) => {
    socket.write("220 ready\r\n");
    socket.on("data", (data) => {
      const refused = data.toString().startsWith("RCPT");
      socket.write(refused ? "550 no such user private@example.com\r\n" : "250 ok\r\n");
    });
  });
  const error: unknown = await sendEmail(email, { env, stepTimeoutMs: 1000 }).catch((e) => e);
  expect(describeMailError(error)).toBe("code EENVELOPE, mail server reply 550");
});

/** Speaks just enough SMTP to take a message, and says so after `delayMs`. */
function acceptMail(delayMs: () => number, onAccepted: () => void) {
  return (socket: Socket) => {
    let inMessage = false;
    socket.on("error", () => {});
    socket.write("220 ready\r\n");
    socket.on("data", (data) => {
      const text = data.toString();
      if (inMessage) {
        if (!text.endsWith("\r\n.\r\n")) return;
        inMessage = false;
        setTimeout(() => {
          onAccepted();
          if (socket.writable) socket.write("250 accepted\r\n");
        }, delayMs());
        return;
      }
      inMessage = text.startsWith("DATA");
      socket.write(inMessage ? "354 go ahead\r\n" : "250 ok\r\n");
    });
  };
}

const request: RepairRequest = {
  name: "Test Person",
  phone: "+966512345678",
  service: "ac-repair",
  area: "ash-shati",
  otherArea: "",
  problem: "Warm air",
  preferredTime: "",
};

// The mail server took the first message but answered too late, so nobody can know that here.
// Trying again must not wait or guess. The owner gets the request twice, which is better than never.
it("sends again when the mail server accepted the first try too late", async () => {
  let accepted = 0;
  const delays = [600, 0];
  const env = await startServer(
    acceptMail(
      () => delays.shift() ?? 0,
      () => accepted++,
    ),
  );
  const once = createSendOnce((r) => sendEmail(buildRequestEmail(r), { env, stepTimeoutMs: 300 }));

  await expect(once.start(request)).rejects.toThrow();
  expect(accepted).toBe(0);
  expect(once.find(request)).toBeUndefined();
  await once.start(request);
  expect(accepted).toBe(1);
  await expect.poll(() => accepted).toBe(2);
});
