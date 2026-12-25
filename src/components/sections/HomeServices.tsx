import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import type { Photo, ServiceSlug } from "@/content/types";
import { findService, servicePath } from "@/lib/services";

const HEADING_ID = "home-services";

/**
 * On phones: the main service as a large card, the others as short rows with the photo at the side.
 * On wide screens: the main service at double size, then two cards of different widths around it.
 */
const layouts = {
  main: {
    card: "flex-col bg-sea text-white sm:col-span-2 lg:row-span-2",
    photo: "h-52 sm:h-80 lg:h-auto lg:min-h-96 lg:grow",
    text: "p-5 lg:p-8",
    name: "text-section",
    summary: "lg:text-lead",
    link: "text-white",
    focus: "focus-visible:outline-white",
    sizes: "(min-width: 64rem) 40rem, 100vw",
  },
  row: {
    card: "bg-mist sm:col-span-2",
    photo: "w-2/5 shrink-0 lg:w-1/2",
    text: "self-center p-4 sm:p-7",
    name: "text-title",
    summary: "",
    link: "text-sea",
    focus: "",
    sizes: "(min-width: 80rem) 38rem, (min-width: 64rem) 25vw, 40vw",
  },
  card: {
    card: "bg-mist sm:flex-col",
    photo: "w-2/5 shrink-0 sm:h-44 sm:w-full",
    text: "self-center p-4 sm:self-start sm:p-6",
    name: "text-title",
    summary: "",
    link: "text-sea",
    focus: "",
    sizes: "(min-width: 64rem) 19rem, (min-width: 40rem) 50vw, 40vw",
  },
};

const cards: {
  slug: ServiceSlug;
  layout: keyof typeof layouts;
  photo: Photo;
  wide?: string;
  position?: string;
}[] = [
  { slug: "ac-repair", layout: "main", photo: photos.homeAcRepair },
  {
    slug: "ac-installation",
    layout: "row",
    photo: photos.homeAcInstallation,
    position: "object-top",
  },
  { slug: "fridge-repair", layout: "card", photo: photos.homeFridge },
  { slug: "washing-machine-repair", layout: "card", photo: photos.homeWashingMachine },
  {
    slug: "annual-service-contracts",
    layout: "row",
    photo: photos.homeContracts,
    position: "object-top-left",
    wide: "lg:col-span-4 lg:min-h-64",
  },
];

export function HomeServices() {
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <SectionHeading id={HEADING_ID}>{home.services.heading}</SectionHeading>
        <ArrowLink href="/services">{home.services.allLink}</ArrowLink>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-5">
        {cards.map(({ slug, layout, photo, wide = "", position = "" }) => {
          const { name, summary } = findService(slug);
          const style = layouts[layout];
          return (
            <article
              key={slug}
              className={`group relative flex overflow-hidden rounded-panel ${style.card} ${wide}`}
            >
              <div className={`relative overflow-hidden ${style.photo}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={style.sizes}
                  className={`object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 ${position}`}
                />
              </div>
              <div className={style.text}>
                <h3 className={style.name}>
                  {/* Stretched over the card, so the card is one large target with one name. */}
                  <Link
                    href={servicePath(slug)}
                    className={`inline-flex min-h-11 items-center after:absolute after:inset-0 after:rounded-panel ${style.focus}`}
                  >
                    {name}
                  </Link>
                </h3>
                <p className={`mt-1 max-w-[44ch] ${style.summary}`}>{summary}</p>
                <span
                  aria-hidden="true"
                  className={`mt-2 inline-block font-semibold underline decoration-1 underline-offset-4 group-hover:decoration-2 ${style.link}`}
                >
                  {home.services.cardLink}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
