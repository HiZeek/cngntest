import React, { ReactNode } from "react";

interface ContentCardProps {
  children: ReactNode;
}

const ContentCard = ({ children }: ContentCardProps) => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-neutral-secondary dark:bg-foundation-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>
    </section>
  );
};

export const LegalParagraph = ({ children }: { children: ReactNode }) => (
  <p className="md:text-xl text-muted-foreground leading-relaxed mb-8">
    {children}
  </p>
);

export const LegalHeading = ({ children }: { children: ReactNode }) => (
  <h2 className="md:text-xl font-bold text-foundation-black dark:text-neutral-secondary mb-6 mt-12">
    {children}
  </h2>
);

export const LegalEmphasisParagraph = ({ children }: { children: ReactNode }) => (
  <p className="md:text-xl text-muted-foreground leading-relaxed mb-8 uppercase">
    {children}
  </p>
);

export default ContentCard;