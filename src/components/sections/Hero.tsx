import { getImageProps } from "next/image";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import { ProblemPicker } from "@/features/problem-picker/ProblemPicker";
import { ContactButtons } from "./ContactButtons";

export function Hero() {
  return (
    <div className="relative isolate overflow-clip">
      <HeroPhoto />
      <div className="mx-auto grid max-w-7xl gap-x-14 px-4 pt-4 pb-24 sm:px-8 sm:pt-10 lg:grid-cols-[5fr_6fr] lg:items-center lg:pt-40 lg:pb-32">
        <div className="motion-safe:animate-settle lg:-mt-20">
          <h1 className="text-display text-balance">{home.heading}</h1>
          <p className="mt-2 max-w-[34ch] sm:max-w-[42ch] lg:mt-6 lg:text-lead">{home.intro}</p>
          <ContactButtons className="lg:mt-9" />
        </div>
        {/* The space above the picker leaves the AC in the photo in clear view. */}
        <div className="mt-14 sm:mt-20 lg:mt-0">
          <ProblemPicker />
        </div>
      </div>
      <HeroCurve />
    </div>
  );
}

/** Phones get their own crop, so the AC and the sofa stay in view. */
function HeroPhoto() {
  const common = { alt: photos.homeLivingRoom.alt, sizes: "100vw", loading: "eager" } as const;
  const wide = getImageProps({ ...common, ...photos.homeLivingRoom }).props;
  const tall = getImageProps({ ...common, ...photos.homeLivingRoomTall }).props;
  return (
    <div className="absolute inset-0 -z-10 bg-mist">
      <picture>
        <source media="(width < 40rem)" srcSet={tall.srcSet} sizes="100vw" />
        <img
          {...wide}
          alt={common.alt}
          fetchPriority="high"
          className="size-full object-cover object-[100%_0%]"
        />
      </picture>
      {/* The tint keeps the text easy to read: from above on phones, from the left on wide screens. */}
      <div className="absolute inset-0 bg-linear-to-b from-white/80 from-18% to-white/0 to-29% sm:from-30% sm:to-45% lg:bg-linear-to-r lg:from-white/65 lg:from-42% lg:to-white/0 lg:to-62%" />
    </div>
  );
}

/** One breath of air along the bottom edge, in the colour of the section below. */
function HeroCurve() {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-testid="hero-curve"
      className="absolute inset-x-0 -bottom-px -z-10 h-12 w-full fill-white lg:h-22"
    >
      <path d="M0 62 C240 8 470 4 760 40 C1040 74 1250 66 1440 18 V90 H0 Z" />
    </svg>
  );
}
