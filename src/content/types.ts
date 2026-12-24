/**
 * Mark anything that is not a confirmed fact with `isPlaceholder: true`.
 * `npm run check:content` finds every marked entry. Remove the mark when the real value is in.
 */
export type Placeholder = { isPlaceholder?: true };

export type Fact<Value> = Placeholder & { value: Value };

export type Service = {
  slug: string;
  name: string;
  summary: string;
  /** What the service covers, in the words a customer would use. */
  covers: string[];
};

export type Area = { slug: string; name: string };

export type Faq = { question: string; answer: string };

export type Review = Placeholder & { text: string };
