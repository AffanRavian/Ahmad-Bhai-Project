import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Section";
import { areas } from "@/content/areas";
import { business } from "@/content/business";
import { home } from "@/content/home";
import { ownPhotos, photos } from "@/content/photos";

const EXPERIENCE_ID = "experience";
const AREAS_ID = "home-areas";

export function HomeExperience() {
  const { heading, text, link } = home.experienceSection;
  const photo = ownPhotos.technicianAtWork ?? photos.homeHands;
  return (
    <section aria-labelledby={EXPERIENCE_ID} className="grid bg-sea-deep text-white md:grid-cols-2">
      <div className="relative h-64 md:h-auto md:min-h-120">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="self-center px-4 py-10 sm:px-8 lg:max-w-160 lg:py-16 lg:pl-16">
        <h2 id={EXPERIENCE_ID} className="text-section">
          <span className="block text-[7rem] leading-[0.85] text-sun lg:text-[12rem]">
            {business.yearsOfExperience}
          </span>{" "}
          {heading}
        </h2>
        <p className="mt-4 max-w-[42ch] lg:text-lead">{text}</p>
        <Link
          href="/about"
          className="mt-3 inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-white"
        >
          {link}
        </Link>
      </div>
    </section>
  );
}

export function HomeAreas() {
  const { heading, text, link } = home.areas;
  const photo = photos.homeJeddah;
  return (
    <section aria-labelledby={AREAS_ID} className="relative isolate overflow-clip bg-sea-deep">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 64rem) 100vw, 56rem"
        className="-z-10 object-cover object-[42%_50%] lg:object-center"
      />
      <div className="mx-auto max-w-7xl px-4 pt-84 pb-4 sm:px-8 sm:pb-8 lg:flex lg:justify-end lg:py-24">
        <GlassPanel className="p-5 sm:p-8 lg:w-md">
          <SectionHeading id={AREAS_ID}>{heading}</SectionHeading>
          <ul className="mt-4 grid gap-2 font-heading text-title font-semibold">
            {areas.map(({ slug, name }) => (
              <li key={slug} className="flex items-center gap-2.5">
                <Icon name="pin" className="size-6 text-sea" />
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4">{text}</p>
          <ArrowLink href="/areas" onGlass>
            {link}
          </ArrowLink>
        </GlassPanel>
      </div>
    </section>
  );
}
