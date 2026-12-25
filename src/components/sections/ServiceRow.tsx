import { ArrowLink } from "@/components/ui/ArrowLink";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo, ServiceSlug } from "@/content/types";
import { findService, servicePath } from "@/lib/services";

type ServiceRowProps = { slug: ServiceSlug; photo?: Photo; isMain?: boolean };

export function ServiceRow({ slug, photo, isMain = false }: ServiceRowProps) {
  const { name, summary, covers } = findService(slug);
  return (
    <article
      className={`grid items-center gap-x-10 gap-y-4 ${isMain ? "py-8 lg:py-12" : "py-6 lg:py-8"} ${
        photo ? (isMain ? "sm:grid-cols-2" : "sm:grid-cols-[1fr_2fr]") : ""
      }`}
    >
      {photo && (
        <PhotoFrame
          photo={photo}
          sizes={
            isMain
              ? "(min-width: 40rem) min(50vw, 37rem), 100vw"
              : "(min-width: 40rem) min(33vw, 25rem), 100vw"
          }
        />
      )}
      <div>
        <h3 className={isMain ? "text-section" : "text-title"}>
          <ArrowLink href={servicePath(slug)}>{name}</ArrowLink>
        </h3>
        <p className={`mt-1 max-w-[61ch] ${isMain ? "lg:text-lead" : ""}`}>{summary}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-ink-soft">
          {covers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
