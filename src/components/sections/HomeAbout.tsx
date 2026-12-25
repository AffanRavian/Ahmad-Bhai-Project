import { ArrowLink } from "@/components/ui/ArrowLink";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { areas } from "@/content/areas";
import { business } from "@/content/business";
import { home } from "@/content/home";
import { ownPhotos } from "@/content/photos";

const EXPERIENCE_ID = "experience";
const AREAS_ID = "home-areas";

export function HomeExperience() {
  const { heading, text, link } = home.experienceSection;
  const photo = ownPhotos.technicianAtWork;
  return (
    <Section
      tone="white"
      labelledBy={EXPERIENCE_ID}
      className={`grid gap-x-14 ${
        photo ? "items-center gap-y-8 lg:grid-cols-[7fr_5fr]" : "gap-y-4 lg:grid-cols-2"
      }`}
    >
      {photo && <PhotoFrame photo={photo} sizes="(min-width: 64rem) 42rem, 100vw" />}
      <div className={photo ? "" : "contents"}>
        <h2 id={EXPERIENCE_ID} className="text-section">
          {business.yearsOfExperience} {heading}
        </h2>
        <div className={photo ? "mt-4" : ""}>
          <p className="max-w-[47ch] lg:text-lead">{text}</p>
          <p className="mt-3">
            <ArrowLink href="/about">{link}</ArrowLink>
          </p>
        </div>
      </div>
    </Section>
  );
}

export function HomeAreas() {
  const { heading, text, link } = home.areas;
  return (
    <Section tone="mist" labelledBy={AREAS_ID} className="grid gap-x-14 gap-y-8 lg:grid-cols-2">
      <div>
        <SectionHeading id={AREAS_ID}>{heading}</SectionHeading>
        <p className="mt-3 max-w-[47ch]">{text}</p>
        <p className="mt-3">
          <ArrowLink href="/areas">{link}</ArrowLink>
        </p>
      </div>
      <ul className="divide-y-2 divide-breeze-1 font-heading text-title font-semibold lg:text-section">
        {areas.map(({ slug, name }) => (
          <li key={slug} className="py-3 first:pt-0">
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
