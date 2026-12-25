import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type ChoiceButtonProps = {
  layout: keyof typeof layouts;
  isCurrent: boolean;
  onClick: () => void;
  children: ReactNode;
};

const tile = "leading-tight lg:min-h-36 lg:text-lead";

const layouts = {
  wide: "min-h-20 flex-row-reverse items-center justify-between text-title leading-tight lg:min-h-36 lg:text-section",
  tile: `min-h-28 flex-col items-start ${tile}`,
  /** Lies flat on the narrowest phones, where it has a line to itself. */
  lastTile: `min-h-12 items-center min-[23.5rem]:min-h-28 min-[23.5rem]:flex-col min-[23.5rem]:items-start ${tile}`,
  row: "text-button min-h-13 items-center px-4 py-2.5 lg:min-h-14",
};

export function ChoiceButton({ layout, isCurrent, onClick, children }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      aria-current={isCurrent}
      onClick={onClick}
      className={`relative flex h-full w-full cursor-pointer rounded-control border bg-white text-left font-heading font-semibold transition-colors hover:border-sea active:bg-mist ${layouts[layout]} ${
        isCurrent ? "border-sea ring-1 ring-sea" : "border-breeze-1"
      }`}
    >
      {children}
      {isCurrent && (
        <Icon
          name="success"
          className={`size-7 text-sea ${
            layout === "row" ? "ml-auto" : "absolute -top-2 -right-2 rounded-full bg-white"
          }`}
        />
      )}
    </button>
  );
}
