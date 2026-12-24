import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type ChoiceButtonProps = {
  layout: keyof typeof layouts;
  isCurrent: boolean;
  onClick: () => void;
  children: ReactNode;
};

const tile = "gap-2 p-2.5 text-small leading-tight lg:min-h-36 lg:p-5 lg:text-body";

const layouts = {
  wide: "min-h-20 flex-row-reverse items-center justify-between px-4 py-3 text-lead lg:min-h-36 lg:px-7 lg:text-title",
  tile: `min-h-28 flex-col items-start justify-between ${tile}`,
  /** Lies flat on the narrowest phones, where it has a line to itself. */
  lastTile: `items-center min-[23.5rem]:min-h-28 min-[23.5rem]:flex-col min-[23.5rem]:items-start min-[23.5rem]:justify-between ${tile}`,
  row: "min-h-13 items-center px-4 py-2.5 lg:min-h-14",
};

export function ChoiceButton({ layout, isCurrent, onClick, children }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      aria-current={isCurrent}
      onClick={onClick}
      className={`relative flex h-full w-full cursor-pointer rounded-control border text-left font-medium transition-colors hover:border-sea hover:bg-white active:bg-mist ${layouts[layout]} ${
        isCurrent ? "border-sea bg-white ring-1 ring-sea" : "border-breeze-1 bg-white/65"
      }`}
    >
      {children}
      {isCurrent && (
        <span
          className={`grid size-7 place-items-center rounded-full bg-sun ${
            layout === "row" ? "ml-auto" : "absolute -top-2 -right-2"
          }`}
        >
          <Icon name="check" className="size-4" />
        </span>
      )}
    </button>
  );
}
