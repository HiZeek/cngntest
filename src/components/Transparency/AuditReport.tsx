import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";

const TransparencyAuditReport = () => {
  const generateYearsData = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const allMonths = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];

    const yearsData = [];

    for (let year = currentYear; year >= 2022; year--) {
      const months =
        year === currentYear ? allMonths.slice(0, currentMonth + 1) : allMonths;

      yearsData.push({
        year: year.toString(),
        months: months,
      });
    }

    return yearsData;
  };

  const years = generateYearsData();

  return (
    <section className="bg-neutral-secondary dark:bg-foundation-primary py-16 sm:py-24">
      <div className="max-w-screen-2xl px-3 sm:px-5 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
          <div>
            <h2 className="text-foundation-black dark:text-neutral-secondary text-5xl font-extrabold font-display mb-6">
              Audit Report
            </h2>
            <p className="max-w-lg text-neutral-tertiary-text dark:text-neutral-secondary/70 text-base leading-relaxed">
              cNGN tokens maintain a 1:1 peg to the Naira, safely held in
              licensed custodian banks. Our monthly reserve audits guarantee
              transparency, verifying the asset backing of each cNGN token.
            </p>
          </div>

          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {years.map((yearData, index) => (
                <AccordionItem
                  key={yearData.year}
                  value={yearData.year}
                  className="border-none"
                  style={{ opacity: 1 - index * 0.15 }}
                >
                  <AccordionTrigger className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-4 hover:no-underline group transition-all [&_svg.lucide-circle-plus]:!hidden [&_svg.lucide-circle-minus]:!hidden">
                    <span className="text-2xl font-bold font-display tracking-wide">
                      {yearData.year}
                    </span>
                    <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-110 group-data-[state=open]:rotate-180" />
                  </AccordionTrigger>

                  <AccordionContent>
                    <div className="bg-foundation-black dark:bg-foundation-alternate p-6">
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {yearData.months.map((month) => (
                          <button
                            key={month}
                            className="text-neutral-secondary px-6 py-4 rounded-lg transition-all font-semibold text-lg tracking-wide"
                          >
                            {month}
                          </button>
                        ))}
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparencyAuditReport;
