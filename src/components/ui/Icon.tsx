// One file per icon, from the build made for Server Components. It works in client components too.
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { WrenchIcon } from "@phosphor-icons/react/dist/ssr/Wrench";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

const icons = {
  phone: PhoneIcon,
  whatsapp: WhatsappLogoIcon,
  mail: EnvelopeSimpleIcon,
  pin: MapPinIcon,
  clock: ClockIcon,
  menu: ListIcon,
  close: XIcon,
  success: CheckCircleIcon,
  error: WarningCircleIcon,
  star: StarIcon,
  wrench: WrenchIcon,
};

export type IconName = keyof typeof icons;

/** Icons repeat nearby text, so screen readers skip them. */
export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const Drawing = icons[name];
  return <Drawing weight="fill" aria-hidden="true" className={`shrink-0 ${className}`} />;
}
