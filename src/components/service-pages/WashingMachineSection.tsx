import { Section, SectionHeading } from "@/components/ui/Section";
import { washProblems } from "@/content/service-pages/washing-machine-repair";
import { Detail } from "./Detail";

const HEADING_ID = "wash-problems";

/** A wash from start to finish, with each fault at the moment it shows. */
export function WashingMachineSection() {
  const { heading, intro, detailLabel, items, types } = washProblems;
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
      <p className="mt-3">{intro}</p>
      <ol className="mt-8 grid lg:mt-14 lg:grid-cols-3">
        {items.map(({ moment, title, text, detail }) => (
          <li
            key={title}
            className="relative border-l-4 border-breeze-2 pb-10 pl-7 last:pb-0 lg:border-t-4 lg:border-l-0 lg:pt-8 lg:pr-10 lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 -left-3.5 size-6 rounded-full border-4 border-white bg-sea lg:-top-3.5 lg:left-0"
            />
            <p className="text-small text-ink-soft">{moment}</p>
            <h3 className="mt-1 text-title font-semibold">{title}</h3>
            <p className="mt-2 max-w-[38ch]">{text}</p>
            <Detail label={detailLabel} text={detail} />
          </li>
        ))}
      </ol>
      <h3 className="mt-14 text-title font-semibold">{types.heading}</h3>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {types.items.map(({ name, text }) => (
          <div key={name} className="rounded-panel bg-mist p-6">
            <dt className="text-lead font-semibold">{name}</dt>
            <dd className="mt-1">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
