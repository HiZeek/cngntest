"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { FAQ, FAQCategory } from "@/app/utils";

interface FAQSectionProps {
  isFullPage?: boolean;
  faqs?: FAQ[];
  faqsByCategory?: Record<FAQCategory, FAQ[]>;
}

const FAQSection = ({
  isFullPage = false,
  faqs,
  faqsByCategory,
}: FAQSectionProps) => {
  const [activeTab, setActiveTab] = useState<FAQCategory>("General");

  const tabs: FAQCategory[] = [
    "General",
    "Reserves & Transparency",
    "Using cNGN",
    "Compliance",
    "Developers",
    "Business & Partnership",
  ];

  if (isFullPage && faqsByCategory) {
    return (
      <section className="py-12 sm:py-16 lg:py-20 bg-neutral-secondary dark:bg-foundation-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 overflow-x-auto">
            <div className="bg-white dark:bg-brand-primary/10 flex gap-2 sm:gap-3 min-w-max rounded-sm sm:min-w-0 p-4 ">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-9 py-2 rounded-sm text-base font-medium whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? "bg-brand-primary text-white"
                      : "bg-white dark:bg-foundation-alternate text-foundation-black dark:text-neutral-secondary border border-neutral-tertiary dark:border-neutral-inverse-primary hover:border-brand-primary dark:hover:border-brand-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-foundation-black dark:text-white mb-8 sm:mb-12">
            {activeTab}
          </h2>

          <Accordion type="single" collapsible className="space-y-0">
            {faqsByCategory[activeTab]?.map((faq: FAQ, index: number) => (
              <AccordionItem
                key={faq.value}
                value={faq.value}
                className={`py-6 sm:py-8 ${
                  index === 0
                    ? "border-t border-neutral-tertiary dark:border-neutral-inverse-primary"
                    : ""
                } border-b border-neutral-tertiary dark:border-neutral-inverse-primary`}
              >
                <AccordionTrigger className="text-left text-base sm:text-lg font-medium text-foundation-black dark:text-white hover:text-brand-primary dark:hover:text-brand-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-brand-primary-dark/10">
      <div className="max-w-[1400px] px-4 sm:px-5 mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-12 sm:mb-16 gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-foundation-black dark:text-neutral-secondary max-w-2xl">
            Frequently Asked Question
          </h2>

          <Link href={"/faq"}>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white flex-shrink-0 self-start"
            >
              SEE MORE
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
        <Accordion
          type="single"
          collapsible
          className="space-y-0 border-t border-neutral-tertiary dark:border-neutral-inverse-primary"
        >
          {faqs?.map((question, i) => (
            <AccordionItem
              className="w-full py-6 sm:py-8 text-left group transition-colors duration-200"
              key={i}
              value={question.value}
            >
              <AccordionTrigger className="text-lg sm:text-xl font-semibold text-foreground pr-4 group-hover:text-brand-primary transition-colors duration-200">
                {question.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {question.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
