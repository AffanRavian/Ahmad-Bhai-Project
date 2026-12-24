"use client";

import { ButtonLink } from "@/components/ui/Button";
import { temporaryRequestText as text } from "@/content/problem-picker";
import { usePicker } from "@/features/problem-picker/PickerProvider";
import { PICKER_HEADING_ID, REQUEST_HEADING_ID } from "@/lib/anchors";

/** Temporary: Stage 4 replaces this with the booking form. */
export function TemporaryRequest() {
  const { appliance, problem, dispatch } = usePicker();
  const answers = [
    { question: text.appliance, answer: appliance?.label },
    { question: text.problem, answer: problem?.label },
  ];

  return (
    <section
      aria-labelledby={REQUEST_HEADING_ID}
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-8 lg:pb-24"
    >
      <div className="rounded-panel border-2 border-dashed border-sea bg-white p-5 sm:p-9">
        <p className="inline-block bg-sun px-2 text-small font-medium">{text.notice}</p>
        <h2
          id={REQUEST_HEADING_ID}
          tabIndex={-1}
          className="mt-3 text-section font-semibold outline-none"
        >
          {text.heading}
        </h2>
        <p className="mt-2 max-w-[60ch]">{text.explanation}</p>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {answers.map(({ question, answer }) => (
            <div key={question}>
              <dt className="text-small text-ink-soft">{question}</dt>
              <dd className="text-lead font-medium">{answer ?? text.empty}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink
          href={`#${PICKER_HEADING_ID}`}
          variant="outline"
          className="mt-6"
          onClick={() => dispatch({ type: "goTo", step: 1 })}
        >
          {problem ? text.change : text.start}
        </ButtonLink>
      </div>
    </section>
  );
}
