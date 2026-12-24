import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/content/business";
import { site } from "@/content/site";
import { REQUEST_HEADING_ID } from "@/lib/anchors";
import { callLink, formatPhone } from "@/lib/phone";
import logo from "../../../public/brand/logo-full.png";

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
          <ButtonLink href={callLink(business.phone.value)} variant="quiet">
            <Icon name="phone" />
            {formatPhone(business.phone.value)}
          </ButtonLink>
          <ButtonLink href={`#${REQUEST_HEADING_ID}`} variant="primary">
            {site.actions.requestRepair}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
