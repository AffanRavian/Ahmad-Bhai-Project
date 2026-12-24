import type { Metadata } from "next";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { PageHeader } from "@/components/sections/PageHeader";
import { PageRequest } from "@/components/sections/PageRequest";
import { QuestionList } from "@/components/sections/QuestionList";
import { faqGroups } from "@/content/faqs";
import { faqPage } from "@/content/pages";
import { findPage } from "@/lib/pages";

export const metadata: Metadata = faqPage.meta;

export default function FaqPage() {
  return (
    <>
      <PageHeader heading={faqPage.heading} intro={faqPage.intro} trail={[findPage("/faq")]}>
        <ContactButtons className="mt-8" />
      </PageHeader>
      <div className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-8 lg:py-20">
          {faqGroups.map(({ heading, items }) => (
            <section key={heading}>
              <h2 className="mb-4 text-title font-semibold">{heading}</h2>
              <QuestionList items={items} />
            </section>
          ))}
        </div>
      </div>
      <PageRequest />
    </>
  );
}
