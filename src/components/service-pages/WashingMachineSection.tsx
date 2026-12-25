import { Section, SectionHeading } from "@/components/ui/Section";
import { washProblems } from "@/content/service-pages/washing-machine-repair";
import { Detail } from "./Detail";

const HEADING_ID = "wash-problems";

/** A wash from start to finish, with each fault at the moment it shows. */
export function WashingMachineSection() {
  const { heading, detailLabel, items } = washProblems;
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
      <ol className="mt-8 grid lg:mt-14 lg:grid-cols-3">
        {items.map(({ moment, title, text, detail }) => (
          <li
            key={title}
            className="border-l-2 border-sea pb-10 pl-7 last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-8 lg:pr-10 lg:pb-0 lg:pl-0"
          >
            <p className="text-small text-ink-soft">{moment}</p>
            <h3 className="mt-1 text-title">{title}</h3>
            <p className="mt-2 max-w-[45ch]">{text}</p>
            <Detail label={detailLabel} text={detail} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
