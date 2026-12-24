import { areas } from "@/content/areas";
import { bookingText, requestText } from "@/content/booking-form";
import { services } from "@/content/services";
import { formatPhone } from "@/lib/phone";
import type { RepairRequest } from "./request-schema";

export type RequestLine = { label: string; value: string };

export function serviceName(request: RepairRequest): string {
  const service = services.find(({ slug }) => slug === request.service);
  return service?.name ?? bookingText.fields.service.notSure;
}

/** The details in reading order. The email and the WhatsApp message are both built from these. */
export function describeRequest(request: RepairRequest): RequestLine[] {
  const { labels } = requestText;
  const area = areas.find(({ slug }) => slug === request.area);
  const lines = [
    { label: labels.name, value: request.name },
    { label: labels.phone, value: formatPhone(request.phone) },
    { label: labels.service, value: serviceName(request) },
    { label: labels.area, value: area?.name ?? request.otherArea },
    { label: labels.problem, value: request.problem },
    { label: labels.preferredTime, value: request.preferredTime },
  ];
  return lines.filter(({ value }) => value !== "");
}

export function requestAsText(request: RepairRequest): string {
  const lines = describeRequest(request).map(({ label, value }) => `${label}: ${value}`);
  return [requestText.heading, ...lines].join("\n");
}
