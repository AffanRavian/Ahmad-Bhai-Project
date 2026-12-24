import { breezeLines } from "@/components/ui/breeze-lines";
import { pickerText } from "@/content/problem-picker";
import type { PickerStep } from "./picker-state";

/** The three curves of the logo, one coloured in for each step reached. */
export function StepProgress({ id, step }: { id: string; step: PickerStep }) {
  return (
    <p id={id} className="flex items-center gap-2.5 text-small text-ink-soft">
      <svg viewBox="16 90 472 390" aria-hidden="true" className="h-6 w-auto fill-none lg:h-8">
        {breezeLines.map((line, index) => (
          <path
            key={line.id}
            d={line.d}
            strokeWidth="34"
            strokeLinecap="round"
            className={`transition-colors duration-300 ${index < step ? "stroke-sea" : "stroke-breeze-1"}`}
          />
        ))}
      </svg>
      {pickerText.step(step, breezeLines.length)}
    </p>
  );
}
