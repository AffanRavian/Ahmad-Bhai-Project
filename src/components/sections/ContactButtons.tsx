import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { callLink, whatsAppLink } from "@/lib/phone";

/** For wide screens. On phones the bar at the bottom always shows the same two actions. */
export function ContactButtons({
  className = "",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const style = onDark ? "min-h-16 min-w-40 text-lead focus-visible:outline-white" : "";
  return (
    <div className={`hidden flex-wrap content-start gap-3 lg:flex ${className}`}>
      <ButtonLink
        href={callLink(business.phone.value)}
        variant={onDark ? "sun" : "outline"}
        className={style}
      >
        <Icon name="phone" />
        {site.actions.call}
      </ButtonLink>
      <ButtonLink href={whatsAppLink(business.whatsapp.value)} variant="whatsapp" className={style}>
        <Icon name="whatsapp" />
        {site.actions.whatsapp}
      </ButtonLink>
    </div>
  );
}
