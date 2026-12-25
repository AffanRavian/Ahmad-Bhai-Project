import { Icon, type IconName } from "@/components/ui/Icon";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { business } from "@/content/business";
import { contactPage } from "@/content/pages";
import type { Fact } from "@/content/types";
import { callLink, formatPhone, whatsAppLink } from "@/lib/phone";
import { canShow } from "@/lib/placeholders";

type Row = { icon: IconName; label: string; fact: Fact; text: string; href?: string };

export function ContactDetails() {
  const { labels } = contactPage;
  const { phone, whatsapp, email, address, workingHours } = business;

  const waysToReachUs: Row[] = [
    {
      icon: "phone",
      label: labels.phone,
      fact: phone,
      text: formatPhone(phone.value),
      href: callLink(phone.value),
    },
    {
      icon: "whatsapp",
      label: labels.whatsapp,
      fact: whatsapp,
      text: formatPhone(whatsapp.value),
      href: whatsAppLink(whatsapp.value),
    },
    {
      icon: "mail",
      label: labels.email,
      fact: email,
      text: email.value,
      href: `mailto:${email.value}`,
    },
  ];
  const visitDetails: Row[] = [
    { icon: "pin", label: labels.address, fact: address, text: address.value },
    { icon: "clock", label: labels.workingHours, fact: workingHours, text: workingHours.value },
  ];
  const rows = [...waysToReachUs, ...visitDetails.filter(({ fact }) => canShow(fact))];

  return (
    <dl className="divide-y divide-line self-start border-y border-line">
      {rows.map(({ icon, label, fact, text, href }) => (
        <div key={label} className="py-4">
          <dt className="flex items-center gap-2 text-ink-soft">
            <Icon name={icon} />
            {label}
            <PlaceholderTag of={fact} />
          </dt>
          <dd className="font-heading text-title font-semibold wrap-anywhere">
            {href ? (
              <a
                href={href}
                className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                {text}
              </a>
            ) : (
              text
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
