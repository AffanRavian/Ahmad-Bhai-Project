import type { Metadata } from "next";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { PageHeader } from "@/components/sections/PageHeader";
import { Icon } from "@/components/ui/Icon";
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
              className="flex items-center gap-4 py-5 text-section font-semibold lg:py-8 lg:text-display"
            >
              <Icon name="pin" className="size-8 lg:size-12" />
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
          <ul className="mt-6 grid gap-3">
            {address.items.map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-1 size-5 text-sea" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-panel bg-mist p-6 lg:p-8">
          <h2 className="text-title font-semibold">{elsewhere.heading}</h2>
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
