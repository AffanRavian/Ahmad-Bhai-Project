import type { ReactNode } from "react";
import { temporaryRequestText as text } from "@/content/problem-picker";
import { REQUEST_HEADING_ID } from "@/lib/anchors";

type TemporaryRequestProps = {
  service?: string;
  /** Leave out where the problem was never asked for. */
  problem?: { answer: string | undefined };
  /** The link that changes the answers. */
  children: ReactNode;
};

/** Temporary: Stage 4 replaces this with the booking form. */
export function TemporaryRequest({ service, problem, children }: TemporaryRequestProps) {
  return (
    <section aria-labelledby={REQUEST_HEADING_ID} className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-20">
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
            <div>
              <dt className="text-small text-ink-soft">{text.service}</dt>
              <dd className="text-lead font-medium">{service ?? text.serviceEmpty}</dd>
            </div>
            {problem && (
              <div>
                <dt className="text-small text-ink-soft">{text.problem}</dt>
                <dd className="text-lead font-medium">{problem.answer ?? text.problemEmpty}</dd>
              </div>
            )}
          </dl>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
