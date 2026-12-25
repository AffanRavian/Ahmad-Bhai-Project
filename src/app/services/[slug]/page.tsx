import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { PageHeader } from "@/components/sections/PageHeader";
import { QuestionList } from "@/components/sections/QuestionList";
import { Steps } from "@/components/sections/Steps";
import { AcInstallationSection } from "@/components/service-pages/AcInstallationSection";
import { AcRepairSection } from "@/components/service-pages/AcRepairSection";
import { AnnualContractsSection } from "@/components/service-pages/AnnualContractsSection";
import { FridgeRepairSection } from "@/components/service-pages/FridgeRepairSection";
import { RelatedServices } from "@/components/service-pages/RelatedServices";
import { WashingMachineSection } from "@/components/service-pages/WashingMachineSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { photos } from "@/content/photos";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import type { Photo, ServiceSlug } from "@/content/types";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { pageMetadata } from "@/lib/page-metadata";
import { findPage } from "@/lib/pages";
import { findService, servicePath } from "@/lib/services";
import { serviceJsonLd } from "@/lib/structured-data";

type Layout = {
  /** The part that is unlike any other service page. */
  Main: ComponentType;
  steps: "row" | "column";
  aside?: ReactNode;
  /** Under the heading of the steps, where the "column" layout has room. */
  processPhoto?: Photo;
};

const headerPhotoSizes = "(min-width: 64rem) 37rem, 100vw";

const layouts: Record<ServiceSlug, Layout> = {
  "ac-repair": {
    Main: AcRepairSection,
    steps: "row",
    aside: <PhotoFrame photo={photos.acCoil} sizes={headerPhotoSizes} preload />,
  },
  "ac-installation": { Main: AcInstallationSection, steps: "column" },
  "fridge-repair": { Main: FridgeRepairSection, steps: "row" },
  "washing-machine-repair": {
    Main: WashingMachineSection,
    steps: "column",
    aside: <PhotoFrame photo={photos.washingMachine} sizes={headerPhotoSizes} preload />,
    processPhoto: photos.appliancePanel,
  },
  "annual-service-contracts": {
    Main: AnnualContractsSection,
    steps: "column",
    aside: <PhotoFrame photo={photos.acWall} sizes={headerPhotoSizes} preload />,
  },
};

/** Any other address under /services is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function isServiceSlug(slug: string): slug is ServiceSlug {
  return slug in servicePages;
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return isServiceSlug(slug) ? pageMetadata(servicePath(slug)) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();

  const { heading, intro, process, questions, related } = servicePages[slug];
  const { Main, steps, aside, processPhoto } = layouts[slug];
  const trail = [findPage("/services"), { name: findService(slug).name, href: servicePath(slug) }];

  return (
    <>
      <JsonLd data={serviceJsonLd(slug)} />
      <PageHeader heading={heading} intro={intro} trail={trail} aside={aside}>
        <ContactButtons className="mt-8" />
      </PageHeader>
      <Main />
      <Section
        tone="mist"
        labelledBy="process"
        className={steps === "column" ? "grid gap-10 lg:grid-cols-[2fr_3fr]" : "grid gap-10"}
      >
        <div>
          <SectionHeading id="process">{process.heading}</SectionHeading>
          {processPhoto && (
            <PhotoFrame
              photo={processPhoto}
              sizes="(min-width: 64rem) 28rem, (min-width: 40rem) 24rem, 100vw"
              className="mt-6 sm:max-w-sm lg:max-w-none"
            />
          )}
        </div>
        <Steps steps={process.steps} layout={steps} />
      </Section>
      <Section tone="white" labelledBy="questions">
        <SectionHeading id="questions">{questions.heading}</SectionHeading>
        <div className="mt-6">
          <QuestionList items={questions.items} />
        </div>
        <RelatedServices items={related} />
      </Section>
      <BookingSection>
        <BookingForm service={slug} />
      </BookingSection>
    </>
  );
}
