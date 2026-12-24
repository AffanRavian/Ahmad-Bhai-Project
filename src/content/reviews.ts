import type { Fact } from "./types";

/** Copy real reviews from the business's own Google listing, word for word. */
export type GoogleReview = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  isPlaceholder?: undefined;
};

export type SampleReview = { text: string; isPlaceholder: true };

const sample: SampleReview = {
  text: "Sample review: replace with a real customer review",
  isPlaceholder: true,
};

/** Samples appear in development only. In production the section stays hidden until a real one is added. */
export const reviews: (GoogleReview | SampleReview)[] = [sample, sample, sample];

export const googleListing: Fact = { value: "https://www.google.com/maps", isPlaceholder: true };

export const reviewsText = {
  heading: "Reviews on Google",
  listingLink: "See the listing on Google",
  rating: (stars: number) => `${stars} out of 5 stars`,
  sampleName: "Reviewer's name",
  sampleRating: "Their star rating goes here",
};
