import Image from "next/image";
import Link from "next/link";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { business } from "@/content/business";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { areaNames } from "@/lib/area-names";
import { callLink, formatPhone, whatsAppLink } from "@/lib/phone";
import { servicePath } from "@/lib/services";
import logo from "../../../public/brand/logo-white.png";

const link =
  "inline-flex min-h-11 min-w-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-white";

const { navigation, footer, actions } = site;
const columns = [
  {
    heading: footer.services,
    links: services.map(({ slug, name }) => ({ name, href: servicePath(slug) })),
  },
  {
    heading: footer.more,
    links: [...navigation.pages.filter(({ href }) => href !== "/services"), footer.privacy],
  },
];

export function Footer() {
  const { name, city, phone, whatsapp, email } = business;
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[2fr_1.4fr_1.2fr_1fr] lg:py-16">
        <div>
          <Image src={logo} alt={name} sizes="13rem" className="h-16 w-auto" />
          <p className="mt-4 max-w-[31ch]">
            {areaNames}, {city}
          </p>
        </div>
        <div>
          <h2 className="">{footer.contact}</h2>
          <ul className="mt-1">
            <li>
              <a href={callLink(phone.value)} className={`${link} font-heading font-semibold`}>
                {footer.phone}: {formatPhone(phone.value)}
              </a>
              <PlaceholderTag of={phone} />
            </li>
            <li>
              <a href={whatsAppLink(whatsapp.value)} className={link}>
                {actions.whatsapp}
              </a>
              <PlaceholderTag of={whatsapp} />
            </li>
            <li>
              <a href={`mailto:${email.value}`} className={link}>
                {email.value}
              </a>
              <PlaceholderTag of={email} />
            </li>
          </ul>
        </div>
        {columns.map(({ heading, links }) => (
          <div key={heading}>
            <h2 className="">{heading}</h2>
            <ul className="mt-1">
              {links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
