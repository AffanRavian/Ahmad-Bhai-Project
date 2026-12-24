import { createServer, type AddressInfo, type Server, type Socket } from "node:net";
import { afterEach, expect, it } from "vitest";
import { readServerEnv } from "@/lib/env";
import { describeMailError, sendEmail } from "./mailer";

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
