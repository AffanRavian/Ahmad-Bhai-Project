import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { photos } from "@/content/photos";
import { fridgeProblems } from "@/content/service-pages/fridge-repair";
import { Detail } from "./Detail";

const HEADING_ID = "fridge-problems";

/** Two opposites side by side, then the faults that have nothing to do with temperature. */
export function FridgeRepairSection() {
  const { heading, detailLabel, tooWarm, tooCold, others } = fridgeProblems;
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
      <div className="mt-8 grid overflow-hidden rounded-panel bg-mist md:grid-cols-2 lg:mt-12">
        {[
          { problem: tooWarm, edge: "border-sun" },
          { problem: tooCold, edge: "border-sea" },
        ].map(({ problem, edge }) => (
          <div key={problem.title} className={`border-t-8 p-6 lg:p-10 ${edge}`}>
            <p className="text-section font-semibold">{problem.label}</p>
            <h3 className="mt-4 text-lead font-semibold">{problem.title}</h3>
            <p className="mt-1 max-w-[42ch]">{problem.text}</p>
            <Detail label={detailLabel} text={problem.detail} />
          </div>
        ))}
      </div>
      <div className="mt-12 grid items-center gap-x-14 gap-y-10 md:grid-cols-[2fr_3fr] lg:mt-16">
        <PhotoFrame
          photo={photos.fridgeSeal}
          sizes="(min-width: 64rem) 29rem, (min-width: 48rem) 40vw, 100vw"
        />
        <div className="grid gap-10">
          {others.map(({ title, text, detail }) => (
            <div key={title}>
              <h3 className="text-title font-semibold">{title}</h3>
              <p className="mt-2 max-w-[48ch]">{text}</p>
              <Detail label={detailLabel} text={detail} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
