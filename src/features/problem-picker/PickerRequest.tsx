"use client";

import { TemporaryRequest } from "@/components/sections/TemporaryRequest";
import { ButtonLink } from "@/components/ui/Button";
import { temporaryRequestText as text } from "@/content/problem-picker";
import { PICKER_HEADING_ID } from "@/lib/anchors";
import { findService } from "@/lib/services";
import { usePicker } from "./PickerProvider";

/** The request section for the home page, filled with the picker's answers. */
export function PickerRequest() {
  const { appliance, problem, dispatch } = usePicker();
  const service = problem?.service ?? appliance?.service;

  return (
    <TemporaryRequest
      service={service ? findService(service).name : appliance?.label}
      problem={{ answer: problem?.label }}
    >
      <ButtonLink
        href={`#${PICKER_HEADING_ID}`}
        variant="outline"
        onClick={() => dispatch({ type: "goTo", step: 1 })}
      >
        {problem ? text.change : text.start}
      </ButtonLink>
    </TemporaryRequest>
  );
}
