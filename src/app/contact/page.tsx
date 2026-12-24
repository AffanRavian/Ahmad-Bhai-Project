import type { Metadata } from "next";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { LocationMap } from "@/components/sections/LocationMap";
import { PageHeader } from "@/components/sections/PageHeader";
import { PageRequest } from "@/components/sections/PageRequest";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { business } from "@/content/business";
import { contactPage } from "@/content/pages";
import { findPage } from "@/lib/pages";

export const metadata: Metadata = contactPage.meta;

export default function ContactPage() {
  const { heading, intro, map } = contactPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/contact")]} />
      <div className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-12 px-4 py-10 sm:px-8 lg:grid-cols-2 lg:py-16">
          <ContactDetails />
          <section aria-labelledby="map">
            <h2 id="map" className="text-title font-semibold">
              {map.heading}
              <PlaceholderTag of={business.mapLocation} />
            </h2>
            <LocationMap location={business.mapLocation.value} />
          </section>
        </div>
      </div>
      <PageRequest />
    </>
  );
}
