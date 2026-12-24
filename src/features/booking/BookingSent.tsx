import { useEffect, useRef } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { bookingText } from "@/content/booking-form";
import { business } from "@/content/business";
import { formatPhone, whatsAppLink } from "@/lib/phone";
import { requestAsText } from "./describe-request";
import type { RepairRequest } from "./request-schema";

type BookingSentProps = { request: RepairRequest; onAgain: () => void };

/** Only shown once the mail server has accepted the request. */
export function BookingSent({ request, onAgain }: BookingSentProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  // The form is gone, so focus moves here. This also makes a screen reader read it out.
  useEffect(() => heading.current?.focus(), []);

  const { sent } = bookingText;
  return (
    <div>
      <span className="grid size-12 place-items-center rounded-full bg-sun">
        <Icon name="check" className="size-7" />
      </span>
      <h3 ref={heading} tabIndex={-1} className="mt-4 text-title font-semibold outline-none">
        {sent.heading}
      </h3>
      <p className="mt-2">{sent.contact(formatPhone(request.phone))}</p>
      {request.preferredTime && <p className="mt-2">{sent.preferredTime}</p>}
      <ButtonLink
        href={whatsAppLink(business.whatsapp.value, requestAsText(request))}
        target="_blank"
        rel="noreferrer"
        variant="whatsapp"
        className="mt-8"
      >
        <Icon name="whatsapp" />
        {sent.whatsapp}
      </ButtonLink>
      <p className="mt-2 max-w-[48ch] text-small">{sent.whatsappNote}</p>
      <Button variant="quiet" className="mt-6 -ml-5" onClick={onAgain}>
        {sent.again}
      </Button>
    </div>
  );
}
