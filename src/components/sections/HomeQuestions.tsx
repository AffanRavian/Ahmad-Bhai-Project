import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { homeFaqs } from "@/content/faqs";
import { home } from "@/content/home";

const HEADING_ID = "home-questions";

export function HomeQuestions() {
  return (
    <Section
      tone="white"
      labelledBy={HEADING_ID}
      className="grid gap-x-14 gap-y-6 lg:grid-cols-[2fr_3fr]"
    >
      <div>
        <SectionHeading id={HEADING_ID}>{home.questions.heading}</SectionHeading>
        <p className="mt-2">
          <ArrowLink href="/faq">{home.questions.link}</ArrowLink>
        </p>
      </div>
      <div className="grid gap-6">
        {homeFaqs.map(({ question, answer }) => (
          <div key={question} className="border-l-4 border-breeze-2 pl-5">
            <h3 className="text-lead">{question}</h3>
            <p className="mt-1 max-w-[60ch]">{answer}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
