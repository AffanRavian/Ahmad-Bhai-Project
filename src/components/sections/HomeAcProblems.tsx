import { SectionHeading } from "@/components/ui/Section";
import { home } from "@/content/home";
import { AcProblemLinks } from "@/features/problem-picker/AcProblemLinks";

const HEADING_ID = "ac-problems";

export function HomeAcProblems() {
  const { heading, intro } = home.acProblems;
  return (
    <section aria-labelledby={HEADING_ID} className="bg-white">
      <div className="mx-auto max-w-7xl sm:px-8 sm:pb-12 lg:pb-20">
        <div className="bg-sun px-4 py-9 sm:rounded-panel sm:p-10 lg:p-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-8">
            <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
            <p className="lg:text-lead">{intro}</p>
          </div>
          <AcProblemLinks />
        </div>
      </div>
    </section>
  );
}
