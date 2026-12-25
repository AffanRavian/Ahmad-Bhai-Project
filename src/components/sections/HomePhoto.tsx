import Image from "next/image";
import { photos } from "@/content/photos";

/**
 * One wide photo of repair work, edge to edge, between the hero and the services.
 * Its top already shows on most first screens, so it does not wait for scrolling.
 */
export function HomePhoto() {
  const { src, alt } = photos.acGauges;
  return (
    <div className="relative h-72 bg-ink sm:h-96 lg:h-[38rem]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        preload
        className="object-cover object-[52%_45%]"
      />
    </div>
  );
}
