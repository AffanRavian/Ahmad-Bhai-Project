import type { ReactNode } from "react";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { QuietBreeze } from "@/components/sections/QuietBreeze";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { bookingText as text } from "@/content/booking-form";
import { REQUEST_HEADING_ID } from "@/lib/anchors";

type BookingSectionProps = {
  /** The home page ends on a strong colour. */
  tone?: "mist" | "strong";
  children: ReactNode;
};

/** The end of every page. Every "Request a repair" button leads here. */
export function BookingSection({ tone = "mist", children }: BookingSectionProps) {
  const isStrong = tone === "strong";
  return (
    <section
      aria-labelledby={REQUEST_HEADING_ID}
      className={`relative isolate overflow-clip ${isStrong ? "bg-sea-deep text-white" : "bg-mist"}`}
    >
      {!isStrong && <QuietBreeze />}
      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-6 px-4 py-12 sm:px-8 lg:grid-cols-[2fr_3fr] lg:py-20">
        <div className={isStrong ? "lg:self-center" : ""}>
          <h2 id={REQUEST_HEADING_ID} tabIndex={-1} className="text-section outline-none">
            {text.heading}
          </h2>
          <p className="mt-3 max-w-[40ch] lg:text-lead">{text.intro}</p>
          <p
            className={`mt-10 hidden lg:block ${isStrong ? "font-heading text-title font-semibold" : "font-medium"}`}
          >
            {text.talkInstead}
          </p>
          <ContactButtons className="mt-3" onDark={isStrong} />
        </div>
        {/* On the strong colour, a pale layer under the glass keeps it clear instead of murky. */}
        <div className={isStrong ? "rounded-panel bg-white/70" : ""}>
          <GlassPanel className="p-5 text-ink sm:p-8">{children}</GlassPanel>
        </div>
      </div>
    </section>
  );
}
