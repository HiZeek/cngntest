import React from "react";
import Container from "@/components/ui/Container";

const UnlockingOpportunities = () => {
  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-brand-primary-dark/20 overflow-hidden">
      <Container>
        <div className="text-start md:text-end mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold font-display leading-tight">
            <span className="text-foundation-black dark:text-neutral-secondary">
              Unlocking{" "}
            </span>
            <br className="md:hidden" />
            <span className="text-brand-primary">Boundless</span>
            <br />
            <span className="text-foundation-black dark:text-neutral-secondary">
              Opportunities
            </span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block relative rounded-2xl overflow-hidden bg-foundation-black dark:bg-foundation-primary">
            <img
              src="/assets/images/unlocking.png"
              alt="Developer platform interface showing code and API integration"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:hidden">
            <div className="relative rounded-2xl overflow-hidden bg-foundation-black dark:bg-foundation-primary mb-8">
              <img
                src="/assets/images/unlocking_mobile.png"
                alt="Mobile developer interface"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default UnlockingOpportunities;
