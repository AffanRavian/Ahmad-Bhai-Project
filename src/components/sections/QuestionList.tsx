import type { Faq } from "@/content/types";

/** Answers stay open: there are few of them, and an open answer can be scanned. */
export function QuestionList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(({ question, answer }) => (
        <div key={question} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[2fr_3fr]">
          <h3 className="font-semibold">{question}</h3>
          <p className="max-w-[60ch]">{answer}</p>
        </div>
      ))}
    </div>
  );
}
