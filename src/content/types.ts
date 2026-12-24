/**
 * Mark anything that is not a confirmed fact with `isPlaceholder: true`.
 * `npm run check:content` finds every marked entry. Remove the mark when the real value is in.
 */
export type Placeholder = { isPlaceholder?: true };

export type Fact = Placeholder & { value: string };

export type Photo = Placeholder & { src: string; alt: string; width: number; height: number };

export type ServiceSlug =
  | "ac-repair"
  | "ac-installation"
  | "fridge-repair"
  | "washing-machine-repair"
  | "annual-service-contracts";

export type Service = {
  slug: ServiceSlug;
  name: string;
  summary: string;
  /** What the service covers, in the words a customer would use. */
  covers: string[];
};

export type Area = { slug: string; name: string };

export type Step = { title: string; text: string };

export type Faq = { question: string; answer: string };

export type PageMeta = { title: string; description: string };

/** The parts every service page has. Each page also has a section of its own. */
export type ServicePage = {
  meta: PageMeta;
  heading: string;
  intro: string;
  process: { heading: string; steps: Step[] };
  questions: { heading: string; items: Faq[] };
  related: { slug: ServiceSlug; reason: string }[];
};

/** `detail` is what helps the technician if the customer mentions it. */
export type ProblemDetail = { title: string; text: string; detail: string };
