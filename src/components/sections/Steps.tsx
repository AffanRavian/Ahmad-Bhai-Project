import type { Step } from "@/content/types";

const layouts = {
  row: { list: "gap-x-10 gap-y-8 lg:grid-cols-3", item: "lg:block" },
  column: { list: "gap-8", item: "" },
};

type StepsProps = { steps: Step[]; layout: keyof typeof layouts };

/** Numbered because the order matters. */
export function Steps({ steps, layout }: StepsProps) {
  return (
    <ol className={`grid ${layouts[layout].list}`}>
      {steps.map(({ title, text }, index) => (
        <li key={title} className={`flex gap-5 ${layouts[layout].item}`}>
          <span
            aria-hidden="true"
            className="w-8 shrink-0 text-section leading-none font-semibold text-sea"
          >
            {index + 1}
          </span>
          <div className={layout === "row" ? "lg:mt-4" : ""}>
            <h3 className="text-lead font-semibold">{title}</h3>
            <p className="mt-1 max-w-[44ch]">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
