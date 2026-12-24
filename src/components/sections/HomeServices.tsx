import Link from "next/link";
import { ApplianceDrawing } from "@/components/ui/ApplianceDrawing";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { home } from "@/content/home";
import { findService, servicePath } from "@/lib/services";

const HEADING_ID = "home-services";
const acRepair = findService("ac-repair");
const appliances = [
  { service: findService("fridge-repair"), drawing: "fridge" },
  { service: findService("washing-machine-repair"), drawing: "washing-machine" },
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
        <article className="relative flex flex-col justify-between gap-10 rounded-panel bg-sea p-6 text-white transition-colors hover:bg-sea-deep sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-10">
          <div>
            <h3 className="text-section font-semibold">
              <Link href={servicePath(acRepair.slug)} className={cardLink}>
                {acRepair.name}
              </Link>
            </h3>
            <p className="mt-2 max-w-[34ch] lg:text-lead">{acRepair.summary}</p>
            <ul className="mt-5 grid gap-1">
              {acRepair.covers.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ApplianceDrawing name="ac" onDark className="h-20 self-end lg:h-36" />
        </article>

        {appliances.map(({ service, drawing }) => (
          <article
            key={service.slug}
            className="relative flex items-center gap-5 rounded-panel bg-mist p-6 transition-colors hover:bg-breeze-quiet sm:flex-col sm:items-start lg:flex-row lg:items-center lg:p-8"
          >
            <ApplianceDrawing name={drawing} className="h-16 lg:h-24" />
            <div>
              <h3 className="text-title font-semibold">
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
