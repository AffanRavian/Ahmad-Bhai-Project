import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { QuietBreeze } from "./QuietBreeze";

type PageHeaderProps = {
  heading: string;
  intro: string;
  trail?: Crumb[];
  /** Buttons under the introduction. */
  children?: ReactNode;
  /** A photo beside the text on wide screens. */
  aside?: ReactNode;
};

export function PageHeader({ heading, intro, trail, children, aside }: PageHeaderProps) {
  return (
    <div className="relative isolate overflow-clip">
      <QuietBreeze />
      <div
        className={`mx-auto max-w-7xl px-4 pt-3 pb-10 sm:px-8 lg:pt-8 lg:pb-16 ${
          aside ? "grid items-center gap-x-14 gap-y-8 lg:grid-cols-2" : ""
        }`}
      >
        <div>
          {trail && <Breadcrumbs trail={trail} />}
          <h1 className="mt-3 max-w-[18ch] text-display font-semibold tracking-tight text-balance lg:mt-6">
            {heading}
          </h1>
          <p className="mt-3 max-w-[46ch] lg:mt-6 lg:text-lead">{intro}</p>
          {children}
        </div>
        {aside}
      </div>
    </div>
  );
}
