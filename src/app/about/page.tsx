import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { aboutPage } from "@/content/pages";
import { ownPhotos } from "@/content/photos";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { findPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  const { heading, intro, factsHeading, facts } = aboutPage;
  const portrait = ownPhotos.technicianPortrait;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/about")]} />
      <Section
        tone="white"
        labelledBy="facts"
        className={portrait && "grid items-center gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr]"}
      >
        {portrait && (
          <PhotoFrame
            photo={portrait}
            sizes="(min-width: 64rem) 29rem, (min-width: 48rem) 40vw, 100vw"
          />
        )}
        <div>
          <SectionHeading id="facts">{factsHeading}</SectionHeading>
          <dl className={`mt-6 grid gap-6 ${portrait ? "" : "md:grid-cols-3 md:gap-10"}`}>
            {facts.map(({ term, text }) => (
              <div key={term}>
                <dt className="text-ink-soft">{term}</dt>
                <dd className="font-heading text-title font-semibold">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <BookingSection>
        <BookingForm />
      </BookingSection>
    </>
  );
}
