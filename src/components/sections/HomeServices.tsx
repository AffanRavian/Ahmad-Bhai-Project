import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import type { Photo } from "@/content/types";
import { findService, servicePath } from "@/lib/services";

const HEADING_ID = "home-services";
const acRepair = findService("ac-repair");
const appliances = [
  { service: findService("fridge-repair"), photo: photos.fridge },
  { service: findService("washing-machine-repair"), photo: photos.washingMachineSmall },
] as const;
const planned = [findService("ac-installation"), findService("annual-service-contracts")];

/** Stretches a link over its whole card, so the card is one large target with one name. */
const cardLink =
  "inline-flex min-h-11 items-center after:absolute after:inset-0 after:rounded-panel";

export function HomeServices() {
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <SectionHeading id={HEADING_ID}>{home.services.heading}</SectionHeading>
        <ArrowLink href="/services">{home.services.allLink}</ArrowLink>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:gap-5">
        <article className="relative flex flex-col overflow-hidden rounded-panel bg-sea text-white transition-colors hover:bg-sea-deep sm:col-span-2 lg:col-span-1 lg:row-span-2">
          <div className="p-6 lg:p-10">
            <h3 className="text-section">
              <Link href={servicePath(acRepair.slug)} className={cardLink}>
                {acRepair.name}
              </Link>
            </h3>
            <p className="mt-2 max-w-[40ch] lg:text-lead">{acRepair.summary}</p>
            <ul className="mt-4 grid list-disc gap-1 pl-5">
              {acRepair.covers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <CardPhoto
            photo={photos.acCoil}
            sizes="(min-width: 64rem) 42rem, 100vw"
            className="min-h-64 grow lg:min-h-80"
            position="object-[50%_35%]"
          />
        </article>

        {appliances.map(({ service, photo }) => (
          <article
            key={service.slug}
            className="relative flex overflow-hidden rounded-panel bg-mist transition-colors hover:bg-breeze-quiet sm:flex-col lg:min-h-64 lg:flex-row"
          >
            <CardPhoto
              photo={photo}
              sizes="(min-width: 64rem) 14rem, (min-width: 40rem) 50vw, 40vw"
              className="w-2/5 shrink-0 sm:h-48 sm:w-full lg:h-auto lg:w-2/5"
            />
            <div className="self-center p-5 sm:self-start lg:self-center lg:p-7">
              <h3 className="text-title">
                <Link href={servicePath(service.slug)} className={cardLink}>
                  {service.name}
                </Link>
              </h3>
              <p className="mt-1">{service.summary}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-x-14 gap-y-6 md:grid-cols-2 lg:mt-12">
        {planned.map(({ slug, name, summary }) => (
          <div key={slug} className="border-t-2 border-ink pt-4">
            <h3 className="text-lead">
              <ArrowLink href={servicePath(slug)}>{name}</ArrowLink>
            </h3>
            <p>{summary}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

type CardPhotoProps = { photo: Photo; sizes: string; className: string; position?: string };

/** Fills its part of the card, whatever the length of the text beside it. */
function CardPhoto({ photo, sizes, className, position = "" }: CardPhotoProps) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className={`object-cover ${position}`}
      />
    </div>
  );
}
