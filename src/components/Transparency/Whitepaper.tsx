import React from "react";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";

const Whitepaper = () => {
  return (
    <section className="bg-white dark:bg-foundation-primary py-16 sm:py-24">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-foundation-black dark:text-neutral-secondary text-5xl sm:text-6xl xl:text-7xl font-extrabold font-display mb-8">
            cNGN Whitepaper
          </h2>

          <p className="max-w-2xl mx-auto text-neutral-tertiary-text dark:text-neutral-secondary/70 text-lg leading-relaxed mb-10">
            cNGN whitepaper provides an in-depth look at how Nigeria&apos;s
            regulated stablecoin is enhancing financial access and stability,
            with faster payments and seamless global transactions.
          </p>

          <div className="w-fit p-1 bg-black/10 rounded-full mx-auto">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-brand-primary text-foundation-black dark:text-neutral-secondary hover:bg-brand-primary hover:text-white transition-all px-8 py-6 text-sm font-semibold rounded-full"
            >
              Explore cNGN WhitePaper
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Whitepaper;
