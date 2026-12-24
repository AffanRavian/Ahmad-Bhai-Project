import type { ReactNode } from "react";
import { ContactButtons } from "@/components/sections/ContactButtons";
import { QuietBreeze } from "@/components/sections/QuietBreeze";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { bookingText as text } from "@/content/booking-form";
import { REQUEST_HEADING_ID } from "@/lib/anchors";

/** The end of every page. Every "Request a repair" button leads here. */
export function BookingSection({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby={REQUEST_HEADING_ID}
      className="relative isolate overflow-clip bg-mist"
    >
      <QuietBreeze />
      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-6 px-4 py-12 sm:px-8 lg:grid-cols-[2fr_3fr] lg:py-20">
        <div>
          <h2
            id={REQUEST_HEADING_ID}
            tabIndex={-1}
            className="text-section font-semibold outline-none"
          >
            {text.heading}
          </h2>
          <p className="mt-3 max-w-[34ch] lg:text-lead">{text.intro}</p>
          <p className="mt-10 hidden font-medium lg:block">{text.talkInstead}</p>
          <ContactButtons className="mt-3" />
        </div>
        <GlassPanel className="p-5 sm:p-8">{children}</GlassPanel>
      </div>
    </section>
  );
}
