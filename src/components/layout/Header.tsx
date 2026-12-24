import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { REQUEST_HEADING_ID } from "@/lib/anchors";
import { callLink, formatPhone } from "@/lib/phone";
import logo from "../../../public/brand/logo-full.png";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b glass">
      <div className="mx-auto flex h-(--header-height) max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="rounded-control">
          <Image
            src={logo}
            alt={`${business.name}, ${site.homeLink}`}
            sizes="11rem"
            preload
            className="h-11 w-auto lg:h-14"
          />
        </Link>
        <div className="hidden items-center gap-3 lg:flex">
          <nav aria-label={site.navigation.label}>
            <NavLinks listClassName="flex" linkClassName="px-3" />
          </nav>
          <ButtonLink href={callLink(business.phone.value)} variant="quiet" className="px-3">
            <Icon name="phone" />
            <span className="xl:hidden">{site.actions.call}</span>
            <span className="hidden xl:inline">{formatPhone(business.phone.value)}</span>
          </ButtonLink>
          <ButtonLink href={`#${REQUEST_HEADING_ID}`} variant="primary">
            {site.actions.requestRepair}
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
