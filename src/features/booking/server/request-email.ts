import { requestText } from "@/content/booking-form";
import { callLink, whatsAppLink } from "@/lib/phone";
import { describeRequest, requestAsText, serviceName } from "../describe-request";
import type { RepairRequest } from "../request-schema";

export type RequestEmail = { subject: string; text: string; html: string };

const jeddahTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Riyadh",
  dateStyle: "medium",
  timeStyle: "medium",
});

/** Nothing the visitor typed goes into the subject, so it cannot carry extra email headers. */
export function buildRequestEmail(request: RepairRequest, now = new Date()): RequestEmail {
  const time = jeddahTime.format(now);
  const origin = requestText.origin(time);
  const rows = describeRequest(request).map(
    ({ label, value }) =>
      `<p style="margin:0 0 16px"><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value).replaceAll("\n", "<br>")}</p>`,
  );

  return {
    // The time makes each subject different, or mail apps would fold separate requests into one.
    subject: `${requestText.heading}: ${serviceName(request)} (${time})`,
    text: `${requestAsText(request)}\n\n${origin}\n`,
    html: `<!doctype html>
<html lang="en">
<body style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5">
<h1 style="font-size:22px">${escapeHtml(requestText.heading)}</h1>
${rows.join("\n")}
<p><a href="${callLink(request.phone)}">${escapeHtml(requestText.call)}</a></p>
<p><a href="${whatsAppLink(request.phone)}">${escapeHtml(requestText.openWhatsApp)}</a></p>
<p>${escapeHtml(origin)}</p>
</body>
</html>`,
  };
}

const htmlCodes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => htmlCodes[character] ?? character);
}
