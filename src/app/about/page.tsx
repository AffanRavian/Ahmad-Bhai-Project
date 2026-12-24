import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Steps } from "@/components/sections/Steps";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { aboutPage } from "@/content/pages";
import { photos } from "@/content/photos";
import { repairSteps, repairStepsHeading } from "@/content/repair-steps";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { findPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  const { heading, intro, factsHeading, facts } = aboutPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/about")]} />
      <Section
        tone="white"
        labelledBy="facts"
        className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr]"
      >
        <PhotoFrame
          photo={photos.technicianPortrait}
          sizes="(min-width: 64rem) 29rem, (min-width: 48rem) 40vw, 100vw"
        />
        <div>
          <SectionHeading id="facts">{factsHeading}</SectionHeading>
          <dl className="mt-6 grid gap-6">
            {facts.map(({ term, text }) => (
              <div key={term}>
                <dt className="text-ink-soft">{term}</dt>
                <dd className="text-title font-medium">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section tone="mist" labelledBy="process" className="grid gap-10">
        <SectionHeading id="process">{repairStepsHeading}</SectionHeading>
        <Steps steps={repairSteps} layout="row" />
      </Section>
      <BookingSection>
        <BookingForm />
      </BookingSection>
    </>
  );
}
