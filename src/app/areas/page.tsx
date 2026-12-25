import type { Metadata } from "next";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { areas } from "@/content/areas";
import { areasPage } from "@/content/pages";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { findPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/areas");

export default function AreasPage() {
  const { heading, intro, listLabel, address, elsewhere } = areasPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/areas")]} />
      <section aria-label={listLabel} className="bg-sea text-white">
        <ul className="mx-auto max-w-7xl divide-y divide-breeze-3 px-4 py-6 sm:px-8 lg:py-10">
          {areas.map(({ slug, name }) => (
            <li
              key={slug}
              className="py-5 font-heading text-section font-bold lg:py-8 lg:text-display"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>
      <Section
        tone="white"
        labelledBy="address"
        className="grid gap-x-14 gap-y-12 lg:grid-cols-[3fr_2fr]"
      >
        <div>
          <SectionHeading id="address">{address.heading}</SectionHeading>
          <ul className="mt-6 grid list-disc gap-2 pl-5 marker:text-sea">
            {address.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-panel bg-mist p-6 lg:p-8">
          <h2 className="text-title">{elsewhere.heading}</h2>
          <p className="mt-2">{elsewhere.text}</p>
          <ContactButtons className="mt-5" />
        </div>
      </Section>
      <BookingSection>
        <BookingForm />
      </BookingSection>
    </>
  );
}
