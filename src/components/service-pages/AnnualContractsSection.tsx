import { Fragment } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { contractComparison } from "@/content/service-pages/annual-service-contracts";

const HEADING_ID = "contract-comparison";
const cell = "px-3 pt-1 pb-4 align-top sm:pt-4 sm:px-6 lg:py-6";

/** People choosing a contract are comparing, so this page compares. */
export function AnnualContractsSection() {
  const { heading, columns, rows } = contractComparison;
  return (
    <Section tone="white" labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
      <table className="mt-8 w-full table-fixed border-collapse text-left lg:mt-12 lg:text-lead">
        <thead>
          <tr className="border-b-2 border-ink">
            <td className="hidden w-1/4 sm:table-cell" />
            <th scope="col" className={`${cell} font-semibold`}>
              {columns.repair}
            </th>
            <th scope="col" className={`${cell} rounded-t-panel font-semibold sm:bg-mist`}>
              {columns.contract}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ question, repair, contract }) => (
            <Fragment key={question}>
              {/* Phones have no room for a third column, so the question gets its own line. */}
              <tr className="sm:hidden">
                <th scope="colgroup" colSpan={2} className="px-3 pt-5 font-medium">
                  {question}
                </th>
              </tr>
              <tr className="border-b border-line">
                <th
                  scope="row"
                  className="hidden py-4 align-top text-body font-medium sm:table-cell lg:py-6"
                >
                  {question}
                </th>
                <td className={cell}>{repair}</td>
                <td className={`${cell} sm:bg-mist`}>{contract}</td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
