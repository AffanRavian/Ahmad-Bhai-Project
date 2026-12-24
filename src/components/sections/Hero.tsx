import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { areas } from "@/content/areas";
import { business } from "@/content/business";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { ProblemPicker } from "@/features/problem-picker/ProblemPicker";
import { callLink, whatsAppLink } from "@/lib/phone";

const areaNames = new Intl.ListFormat("en-GB").format(areas.map(({ name }) => name));

export function Hero() {
  const experience = (
    <strong className="font-semibold">
      {business.yearsOfExperience} {home.experience}.
    </strong>
  );

  return (
    <section className="mx-auto grid max-w-7xl gap-x-14 px-4 pt-5 pb-8 sm:px-8 sm:pb-12 lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_auto_1fr] lg:pt-16 lg:pb-24">
      <div className="sm:-order-2 lg:row-start-1">
        <h1 className="text-display font-semibold tracking-tight text-balance">{home.heading}</h1>
        <p className="mt-2 max-w-[36ch] lg:mt-6 lg:text-lead">{home.intro}</p>
        <p className="mt-1 sm:hidden">
          {experience} {home.brandsShort}
        </p>
      </div>

      <div className="hidden flex-wrap content-start gap-3 lg:row-start-3 lg:mt-9 lg:flex">
        <ButtonLink href={callLink(business.phone.value)} variant="outline">
          <Icon name="phone" />
          {site.actions.call}
        </ButtonLink>
        <ButtonLink href={whatsAppLink(business.whatsapp.value)} variant="whatsapp">
          <Icon name="whatsapp" />
          {site.actions.whatsapp}
        </ButtonLink>
      </div>

      <div className="relative mt-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0">
        {/* The logo's sun, half above the glass and half glowing through it. */}
        <span
          aria-hidden="true"
          className="absolute -top-5 right-7 -z-10 size-18 rounded-full bg-sun sm:-top-8 lg:-top-10 lg:right-14 lg:size-28"
        />
        <ProblemPicker />
      </div>

      <p className="mt-6 text-balance sm:hidden">
        {home.areasShort} {areaNames}.
      </p>
      <p className="hidden max-w-[36ch] sm:-order-1 sm:mt-3 sm:block lg:row-start-2 lg:mt-5 lg:text-lead">
        {experience} {home.coverage} {areaNames}.
      </p>
    </section>
  );
}
