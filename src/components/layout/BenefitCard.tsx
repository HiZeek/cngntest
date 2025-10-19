import React from "react";

interface BenefitCardProps {
  title: string;
  description: string;
}

const BenefitCard = ({ title, description }: BenefitCardProps) => {
  return (
    <div className="bg-white dark:bg-foundation-alternate rounded-lg p-6 sm:p-8 border border-neutral-tertiary dark:border-neutral-inverse-primary hover:border-brand-primary dark:hover:border-brand-primary transition-all hover:shadow-md">
      <h3 className="text-base font-extrabold text-foundation-black dark:text-neutral-secondary mb-4 leading-tight">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};

export default BenefitCard;
