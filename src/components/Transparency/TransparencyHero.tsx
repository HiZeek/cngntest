import React from "react";
import Container from "@/components/ui/Container";

const TransparencyHero = () => {
  return (
    <section className="relative bg-neutral-secondary dark:bg-brand-primary-dark/20 min-h-[90vh] flex items-center justify-center overflow-hidden py-16 sm:py-24">
      <Container>
        <div className="relative z-10 text-center max-w-7xl mx-auto">
          <h1 className="text-foundation-black dark:text-neutral-secondary text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight font-display leading-tight">
            Verified Reserves.
          </h1>

          <h2 className="text-foundation-black dark:text-neutral-secondary text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight font-display mb-8">
            Real World <span className="text-brand-primary">Assurance</span>
          </h2>

          <p className="text-lg sm:text-xl text-neutral-tertiary-text dark:text-muted-foreground max-w-6xl mx-auto leading-relaxed">
            The cNGN tokens are maintained at a 1:1 ratio with the Naira and
            securely held in licensed custodian banks. We conduct monthly audits
            on reserve funds to provide a transparent overview of the asset
            backing supporting cNGN tokens.
          </p>
        </div>
      </Container>
    </section>
  );
};
export default TransparencyHero;
