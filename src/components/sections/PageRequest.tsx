import { ButtonLink } from "@/components/ui/Button";
import { temporaryRequestText as text } from "@/content/problem-picker";
import type { ServiceSlug } from "@/content/types";
import { PICKER_HEADING_ID } from "@/lib/anchors";
import { findService } from "@/lib/services";
import { TemporaryRequest } from "./TemporaryRequest";

/** The request section for every page except home, with that page's service already chosen. */
export function PageRequest({ service }: { service?: ServiceSlug }) {
  return (
    <TemporaryRequest service={service && findService(service).name}>
      <ButtonLink href={service ? "/services" : `/#${PICKER_HEADING_ID}`} variant="outline">
        {service ? text.otherService : text.start}
      </ButtonLink>
    </TemporaryRequest>
  );
}
