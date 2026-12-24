import { Section, SectionHeading } from "@/components/ui/Section";
import { repairSteps, repairStepsHeading } from "@/content/repair-steps";
import { Steps } from "./Steps";

const HEADING_ID = "how-it-works";

export function HomeSteps() {
  return (
    <Section tone="mist" labelledBy={HEADING_ID} className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <SectionHeading id={HEADING_ID}>{repairStepsHeading}</SectionHeading>
      <Steps steps={repairSteps} layout="column" />
    </Section>
  );
}
