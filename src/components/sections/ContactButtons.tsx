import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { callLink, whatsAppLink } from "@/lib/phone";

/** For wide screens. On phones the bar at the bottom always shows the same two actions. */
export function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`hidden flex-wrap content-start gap-3 lg:flex ${className}`}>
      <ButtonLink href={callLink(business.phone.value)} variant="outline">
        <Icon name="phone" />
        {site.actions.call}
      </ButtonLink>
      <ButtonLink href={whatsAppLink(business.whatsapp.value)} variant="whatsapp">
        <Icon name="whatsapp" />
        {site.actions.whatsapp}
      </ButtonLink>
    </div>
  );
}
