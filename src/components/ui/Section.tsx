import type { ReactNode } from "react";

const tones = { mist: "bg-mist", white: "bg-white" };

type SectionProps = {
  tone: keyof typeof tones;
  /** Id of the heading that names this section. */
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

export function Section({ tone, labelledBy, className = "", children }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className={tones[tone]}>
      <div className={`mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-20 ${className}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="max-w-[22ch] text-section font-semibold text-balance">
      {children}
    </h2>
  );
}
