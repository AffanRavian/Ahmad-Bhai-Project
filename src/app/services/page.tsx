import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceRow } from "@/components/sections/ServiceRow";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { servicesPage } from "@/content/pages";
import { photos } from "@/content/photos";
import { PICKER_HEADING_ID } from "@/lib/anchors";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { findPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/services");

export default function ServicesPage() {
  const { heading, intro, repairs, planned, notSure } = servicesPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/services")]} />
      <Section tone="white" labelledBy="repairs">
        <SectionHeading id="repairs">{repairs}</SectionHeading>
        <div className="mt-6 divide-y divide-line lg:mt-10">
          <ServiceRow slug="ac-repair" photo={photos.acGauges} isMain />
          <ServiceRow slug="fridge-repair" photo={photos.fridgeSmall} />
          <ServiceRow slug="washing-machine-repair" photo={photos.washingMachine} />
        </div>
      </Section>
      <Section tone="mist" labelledBy="planned">
        <SectionHeading id="planned">{planned}</SectionHeading>
        <div className="mt-2 grid gap-x-14 lg:mt-6 lg:grid-cols-2">
          <ServiceRow slug="ac-installation" />
          <ServiceRow slug="annual-service-contracts" />
        </div>
        <div className="mt-8 rounded-panel bg-white p-6 lg:p-8">
          <h2 className="text-title">{notSure.heading}</h2>
          <p className="mt-1">{notSure.text}</p>
          <ArrowLink href={`/#${PICKER_HEADING_ID}`}>{notSure.link}</ArrowLink>
        </div>
      </Section>
      <BookingSection>
        <BookingForm />
      </BookingSection>
    </>
  );
}
