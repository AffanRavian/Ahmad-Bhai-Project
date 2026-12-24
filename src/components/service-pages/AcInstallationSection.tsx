import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { photos } from "@/content/photos";
import { acTypes } from "@/content/service-pages/ac-installation";
import { Detail } from "./Detail";

const HEADING_ID = "ac-types";

/** Led by photos, because people recognise a type of AC by sight. */
export function AcInstallationSection() {
  const { heading, detailLabel, split, window: windowUnit, ducted } = acTypes;
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
      <article className="mt-8 grid items-center gap-x-14 gap-y-5 lg:mt-12 lg:grid-cols-[3fr_2fr]">
        <PhotoFrame photo={photos.splitUnit} sizes="(min-width: 64rem) 44rem, 100vw" />
        <div>
          <h3 className="text-title font-semibold">{split.title}</h3>
          <p className="mt-2 max-w-[44ch]">{split.text}</p>
          <Detail label={detailLabel} text={split.detail} />
        </div>
      </article>
      <div className="mt-12 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:mt-16">
        {[
          { type: windowUnit, photo: photos.windowUnit },
          { type: ducted, photo: photos.ductedUnit },
        ].map(({ type, photo }) => (
          <article key={type.title} className="grid content-start gap-5 xl:grid-cols-2">
            <PhotoFrame
              photo={photo}
              sizes="(min-width: 80rem) 18rem, (min-width: 40rem) 45vw, 100vw"
            />
            <div>
              <h3 className="text-title font-semibold">{type.title}</h3>
              <p className="mt-2">{type.text}</p>
              <Detail label={detailLabel} text={type.detail} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
