import { Section, SectionHeading } from "@/components/ui/Section";
import { acProblems } from "@/content/service-pages/ac-repair";
import { Detail } from "./Detail";

const HEADING_ID = "ac-problems";

/** Four signs of equal weight, in large type. */
export function AcRepairSection() {
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{acProblems.heading}</SectionHeading>
      <div className="mt-8 grid gap-x-14 md:grid-cols-2 lg:mt-12">
        {acProblems.items.map(({ title, text, detail }) => (
          <div key={title} className="border-t-2 border-sea pt-5 pb-9">
            <h3 className="text-title font-semibold">{title}</h3>
            <p className="mt-2 max-w-[46ch]">{text}</p>
            <Detail label={acProblems.detailLabel} text={detail} />
          </div>
        ))}
      </div>
    </Section>
  );
}
