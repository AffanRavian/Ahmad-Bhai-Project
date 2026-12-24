import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { bookingText } from "@/content/booking-form";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { callLink, whatsAppLink } from "@/lib/phone";
import { requestAsText } from "./describe-request";
import type { RepairRequest } from "./request-schema";

type BookingFailedProps = {
  reason: keyof Pick<typeof bookingText.failed, "email" | "limit">;
  /** Missing while the visitor is editing and an answer is not valid yet. */
  request: RepairRequest | undefined;
};

export function BookingFailed({ reason, request }: BookingFailedProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  const { failed } = bookingText;
  return (
    <div className="rounded-control border-2 border-error bg-white p-5 sm:col-span-2">
      <h3 ref={heading} tabIndex={-1} className="text-lead font-semibold outline-none">
        {failed[reason].heading}
      </h3>
      <p className="mt-1">{failed[reason].text}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <ButtonLink
          href={whatsAppLink(business.whatsapp.value, request && requestAsText(request))}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
        >
          <Icon name="whatsapp" />
          {failed.whatsapp}
        </ButtonLink>
        <ButtonLink href={callLink(business.phone.value)} variant="outline">
          <Icon name="phone" />
          {site.actions.call}
        </ButtonLink>
      </div>
    </div>
  );
}
