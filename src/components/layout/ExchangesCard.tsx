import { benefitsThree, benefitsTwo } from "@/app/utils";
import React from "react";
import BenefitCard from "./BenefitCard";

interface ExchangesCardProp {
  titleOne?: string;
  titleTwo?: string;
  fintech?: boolean;
}

const ExchangesCard = ({ titleOne, titleTwo, fintech }: ExchangesCardProp) => {
  const benefits = fintech ? benefitsThree : benefitsTwo;

  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-foundation-primary relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-12 sm:mb-16">
            <span className="text-brand-primary">{titleOne}</span> {titleTwo}
          </h2>
        }

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExchangesCard;
