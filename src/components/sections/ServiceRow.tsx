import { ApplianceDrawing } from "@/components/ui/ApplianceDrawing";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { Appliance } from "@/content/problem-picker";
import type { ServiceSlug } from "@/content/types";
import { findService, servicePath } from "@/lib/services";

type ServiceRowProps = { slug: ServiceSlug; drawing?: Appliance["id"]; isMain?: boolean };

export function ServiceRow({ slug, drawing, isMain = false }: ServiceRowProps) {
  const { name, summary, covers } = findService(slug);
  return (
    <article
      className={`grid items-center gap-x-10 gap-y-4 ${isMain ? "py-8 lg:py-12" : "py-6 lg:py-8"} ${
        drawing ? "sm:grid-cols-[1fr_2fr]" : ""
      }`}
    >
      {drawing && (
        <ApplianceDrawing name={drawing} className={isMain ? "h-20 lg:h-36" : "h-16 lg:h-24"} />
      )}
      <div>
        <h3 className={isMain ? "text-section" : "text-title"}>
          <ArrowLink href={servicePath(slug)}>{name}</ArrowLink>
        </h3>
        <p className={`mt-1 max-w-[52ch] ${isMain ? "lg:text-lead" : ""}`}>{summary}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-ink-soft">
          {covers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
