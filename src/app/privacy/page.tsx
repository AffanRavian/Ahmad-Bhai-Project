import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PageRequest } from "@/components/sections/PageRequest";
import { privacyPage } from "@/content/pages";
import { findPage } from "@/lib/pages";

export const metadata: Metadata = privacyPage.meta;

export default function PrivacyPage() {
  const { heading, intro, draft, sections } = privacyPage;
  return (
    <>
      <PageHeader heading={heading} intro={intro} trail={[findPage("/privacy")]} />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:py-16">
          {draft.isPlaceholder && (
            <aside className="mb-12 max-w-[68ch] bg-sun p-5">
              <p className="font-semibold">{draft.heading}</p>
              <ul className="mt-2 list-disc pl-5">
                {draft.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          )}
          <div className="grid max-w-[68ch] gap-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-title font-semibold">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
      <PageRequest />
    </>
  );
}
