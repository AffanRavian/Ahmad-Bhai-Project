import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { REQUEST_HEADING_ID } from "@/lib/anchors";
import { callLink, whatsAppLink } from "@/lib/phone";

export function MobileActionBar() {
  return (
    <nav
      aria-label={site.quickContact}
      className="fixed inset-x-0 bottom-0 z-20 grid min-h-(--action-bar-height) grid-cols-[4fr_6fr_7.5fr] items-center gap-2 border-t glass px-3 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ButtonLink href={callLink(business.phone.value)} variant="outline" size="compact">
        <Icon name="phone" />
        {site.actions.call}
      </ButtonLink>
      <ButtonLink href={whatsAppLink(business.whatsapp.value)} variant="whatsapp" size="compact">
        <Icon name="whatsapp" />
        {site.actions.whatsapp}
      </ButtonLink>
      <ButtonLink href={`#${REQUEST_HEADING_ID}`} variant="primary" size="compact">
        {site.actions.requestRepair}
      </ButtonLink>
    </nav>
  );
}
