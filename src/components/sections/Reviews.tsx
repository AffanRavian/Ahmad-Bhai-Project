import { Icon } from "@/components/ui/Icon";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Section, SectionHeading } from "@/components/ui/Section";
import { googleListing, reviews, reviewsText } from "@/content/reviews";
import { canShow } from "@/lib/placeholders";

const HEADING_ID = "reviews";

/** Hidden in production until content/reviews.ts holds at least one real review. */
export function Reviews() {
  const visible = reviews.filter((review) => canShow(review));
  if (visible.length === 0) return null;

  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{reviewsText.heading}</SectionHeading>
      <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((review, index) => (
          <li key={index} className="border-t-2 border-line pt-5">
            {review.isPlaceholder ? (
              <p className="text-small text-ink-soft">
                {reviewsText.sampleRating}
                <PlaceholderTag of={review} />
              </p>
            ) : (
              <Stars rating={review.rating} />
            )}
            {/* Reviews are quoted exactly, so they may be in Arabic. */}
            <blockquote dir="auto" className="mt-2">
              {review.text}
            </blockquote>
            <p dir="auto" className="mt-2 font-medium">
              {review.isPlaceholder ? reviewsText.sampleName : review.name}
            </p>
          </li>
        ))}
      </ul>
      {!googleListing.isPlaceholder && (
        <p className="mt-6">
          <a
            href={googleListing.value}
            className="inline-flex min-h-11 items-center font-medium text-sea underline underline-offset-4"
          >
            {reviewsText.listingLink}
          </a>
        </p>
      )}
    </Section>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <p role="img" aria-label={reviewsText.rating(rating)} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Icon
          key={star}
          name="star"
          className={`size-5 ${star <= rating ? "text-ink" : "text-line"}`}
        />
      ))}
    </p>
  );
}
