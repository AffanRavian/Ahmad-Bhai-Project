"use client";

import { home } from "@/content/home";
import { REQUEST_HEADING_ID } from "@/lib/anchors";
import { usePicker } from "./PickerProvider";

/** Links, not buttons: each one goes to the request form and fills in its problem on the way. */
export function AcProblemLinks() {
  const { dispatch } = usePicker();
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {home.acProblems.choices.map(({ id, label, text }) => (
        <li key={id}>
          <a
            href={`#${REQUEST_HEADING_ID}`}
            onClick={() => dispatch({ type: "answer", applianceId: "ac", problemId: id })}
            className="flex h-full flex-col rounded-control bg-white p-4 transition-[background-color,translate] duration-300 hover:bg-mist motion-safe:hover:-translate-y-1 lg:min-h-44 lg:p-6"
          >
            <span className="font-heading text-title leading-tight font-bold">{label}</span>
            <span className="mt-1.5 text-small lg:mt-auto lg:text-body">{text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
