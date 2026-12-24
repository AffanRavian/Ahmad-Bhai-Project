import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { notFoundPage } from "@/content/pages";
import { services } from "@/content/services";
import { BookingForm } from "@/features/booking/BookingForm";
import { BookingSection } from "@/features/booking/BookingSection";
import { servicePath } from "@/lib/services";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  const { heading, intro, homeLink, servicesHeading } = notFoundPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro}>
        <ButtonLink href="/" variant="outline" className="mt-6">
          {homeLink}
        </ButtonLink>
      </PageHeader>
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:py-16">
          <h2 className="text-title font-semibold">{servicesHeading}</h2>
          <ul className="mt-3 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ slug, name }) => (
              <li key={slug}>
                <ArrowLink href={servicePath(slug)}>{name}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <BookingSection>
        <BookingForm />
      </BookingSection>
    </>
  );
}
