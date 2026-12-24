import Image from "next/image";
import { areas } from "@/content/areas";
import { business } from "@/content/business";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { callLink, formatPhone, whatsAppLink } from "@/lib/phone";
import logo from "../../../public/brand/logo-white.png";

const link =
  "inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:py-16">
        <Image src={logo} alt={business.name} sizes="13rem" className="h-16 w-auto" />
        <div>
          <h2 className="font-semibold">{site.footer.contact}</h2>
          <ul className="mt-1">
            <li>
              <a href={callLink(business.phone.value)} className={link}>
                {site.footer.phone}: {formatPhone(business.phone.value)}
              </a>
            </li>
            <li>
              <a href={whatsAppLink(business.whatsapp.value)} className={link}>
                {site.actions.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email.value}`} className={link}>
                {business.email.value}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">{site.footer.services}</h2>
          <ul className="mt-3 grid gap-2">
            {services.map(({ slug, name }) => (
              <li key={slug}>{name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">{site.footer.areas}</h2>
          <ul className="mt-3 grid gap-2">
            {areas.map(({ slug, name }) => (
              <li key={slug}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
