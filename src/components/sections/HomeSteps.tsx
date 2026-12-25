import { Section, SectionHeading } from "@/components/ui/Section";
import { repairSteps, repairStepsHeading } from "@/content/repair-steps";

const HEADING_ID = "how-it-works";

/** Numbered and joined by a line, because the order matters. */
export function HomeSteps() {
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{repairStepsHeading}</SectionHeading>
      <ol className="mt-6 grid md:mt-8 md:grid-cols-3">
        {repairSteps.map(({ title, text }, index) => (
          <li key={title} className="group flex gap-4 md:block">
            <div aria-hidden="true" className="flex flex-col items-center md:flex-row">
              <span className="w-10 text-center font-heading text-[4.5rem] leading-[0.9] font-bold text-sea md:w-auto md:text-[6rem]">
                {index + 1}
              </span>
              <span className="my-2 w-0.5 grow bg-breeze-2 group-last:hidden md:mx-5 md:my-0 md:h-0.5 md:w-auto" />
            </div>
            <div className="pb-7 group-last:pb-0 md:mt-3 md:pr-10 md:pb-0">
              <h3 className="text-title">{title}</h3>
              <p className="mt-1 max-w-[40ch]">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
