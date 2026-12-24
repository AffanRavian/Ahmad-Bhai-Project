import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { homeFaqs } from "@/content/faqs";
import { home } from "@/content/home";
import { QuestionList } from "./QuestionList";

const HEADING_ID = "home-questions";

export function HomeQuestions() {
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{home.questions.heading}</SectionHeading>
      <div className="mt-6 mb-3">
        <QuestionList items={homeFaqs} />
      </div>
      <ArrowLink href="/faq">{home.questions.link}</ArrowLink>
    </Section>
  );
}
