"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Icon } from "@/components/ui/Icon";
import { photos } from "@/content/photos";
import type { Photo } from "@/content/types";
import { appliances, pickerText, type Appliance } from "@/content/problem-picker";
import { site } from "@/content/site";
import { PICKER_HEADING_ID, REQUEST_HEADING_ID } from "@/lib/anchors";
import { ChoiceButton } from "./ChoiceButton";
import type { PickerStep } from "./picker-state";
import { usePicker } from "./PickerProvider";
import { StepProgress } from "./StepProgress";

const PROGRESS_ID = "picker-progress";
/**
 * Cooling is the heart of the business, so its choice is the largest. The narrowest phones have
 * room for two tiles beside each other, so there the last one gets its own line.
 */
const choices: Record<
  Appliance["id"],
  { layout: "wide" | "tile" | "lastTile"; place?: string; photo?: Photo }
> = {
  ac: { layout: "wide", place: "col-span-full", photo: photos.acWall },
  fridge: { layout: "tile", photo: photos.fridgeSmall },
  "washing-machine": { layout: "tile", photo: photos.washingMachineSmall },
  other: { layout: "lastTile", place: "max-[23.5rem]:col-span-full" },
};

export function ProblemPicker() {
  const { step, appliance, problem, dispatch } = usePicker();
  const heading = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef<PickerStep>(step);

  // The pressed button disappears with its step, so focus moves to the new question. This is
  // also what makes a screen reader read the question out.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    heading.current?.focus();
  }, [step]);

  const questions: Record<PickerStep, string> = {
    1: pickerText.firstQuestion,
    2: appliance?.question ?? "",
    3: pickerText.summaryHeading,
  };
  const canGoForward = (step === 1 && appliance) || (step === 2 && problem);

  return (
    <GlassPanel className="flex flex-col p-4 sm:p-7 lg:min-h-[31rem] lg:p-9">
      <StepProgress id={PROGRESS_ID} step={step} />
      <h2
        ref={heading}
        id={PICKER_HEADING_ID}
        tabIndex={-1}
        aria-describedby={PROGRESS_ID}
        className="mt-1 text-title outline-none lg:mt-2 lg:text-section"
      >
        {questions[step]}
      </h2>

      {step === 1 && (
        <ul
          aria-labelledby={PICKER_HEADING_ID}
          className="mt-3 grid grid-cols-2 gap-2.5 min-[23.5rem]:grid-cols-3 lg:mt-6 lg:gap-4"
        >
          {appliances.map(({ id, label, hint }) => (
            <li key={id} className={choices[id].place}>
              <ChoiceButton
                layout={choices[id].layout}
                isCurrent={id === appliance?.id}
                onClick={() => dispatch({ type: "chooseAppliance", id })}
              >
                <ChoicePicture photo={choices[id].photo} isWide={choices[id].layout === "wide"} />
                <span
                  className={choices[id].layout === "wide" ? "px-4 py-2 lg:px-6" : "p-2 lg:p-4"}
                >
                  {label}
                  {hint && (
                    <span className="block font-sans text-small font-normal text-balance lg:text-body">
                      {hint}
                    </span>
                  )}
                </span>
              </ChoiceButton>
            </li>
          ))}
        </ul>
      )}

      {step === 2 && appliance && (
        <ul aria-labelledby={PICKER_HEADING_ID} className="mt-3 grid gap-2 lg:mt-5">
          {appliance.problems.map(({ id, label }) => (
            <li key={id}>
              <ChoiceButton
                layout="row"
                isCurrent={id === problem?.id}
                onClick={() => dispatch({ type: "chooseProblem", id })}
              >
                {label}
              </ChoiceButton>
            </li>
          ))}
        </ul>
      )}

      {step === 3 && appliance && problem && (
        <div className="mt-4 lg:mt-6">
          <p>
            <span className="block text-small text-ink-soft">{pickerText.yourAnswers}</span>
            <span className="font-semibold">
              {appliance.label}: {problem.label}
            </span>
          </p>
          <p className="mt-5 max-w-[40ch] text-lead">{problem.reply}</p>
          <ButtonLink
            href={`#${REQUEST_HEADING_ID}`}
            variant="primary"
            className="mt-6 w-full sm:w-auto"
          >
            {site.actions.requestRepair}
          </ButtonLink>
        </div>
      )}

      {(step > 1 || canGoForward) && (
        <div className="mt-auto flex justify-between pt-4">
          {step > 1 && (
            <Button
              variant="quiet"
              className="-ml-5"
              onClick={() => dispatch({ type: "goTo", step: step === 3 ? 2 : 1 })}
            >
              {pickerText.back}
            </Button>
          )}
          {canGoForward && (
            <Button
              variant="outline"
              className="ml-auto"
              onClick={() => dispatch({ type: "goTo", step: step === 1 ? 2 : 3 })}
            >
              {pickerText.next}
            </Button>
          )}
        </div>
      )}
    </GlassPanel>
  );
}

/** The label beside it already names the appliance, so the photo has no text of its own. */
function ChoicePicture({ photo, isWide }: { photo: Photo | undefined; isWide: boolean }) {
  if (!photo) {
    // As tall as the photos beside it, so the labels line up.
    return (
      <span className="p-2 pb-0 min-[23.5rem]:h-15 lg:h-24 lg:p-4 lg:pb-0">
        <Icon name="wrench" className="size-8 text-sea lg:size-10" />
      </span>
    );
  }
  return (
    <span
      className={`relative block overflow-hidden ${
        isWide
          ? "w-1/2 self-stretch rounded-r-[calc(var(--radius-control)-1px)]"
          : "h-15 w-full rounded-t-[calc(var(--radius-control)-1px)] lg:h-24"
      }`}
    >
      <Image
        src={photo.src}
        alt=""
        fill
        loading="eager"
        sizes={isWide ? "(min-width: 64rem) 18rem, 45vw" : "(min-width: 64rem) 11rem, 30vw"}
        className="object-cover"
      />
    </span>
  );
}
