import React from "react";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import { benefits } from "@/app/utils";
import BusinessCard from "../layout/Card";

const WhyBusinessesSection = () => {
  return (
    <section className="py-16 sm:py-24 dark:bg-gradient-to-b dark:from-brand-primary-dark/20 dark:to-brand-primary-dark/10">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16">
          <div className="flex-1">
            <h2 className="text-4xl xl:text-5xl font-extrabold font-display leading-tight mb-6">
              <span className="text-foundation-black dark:text-neutral-secondary">
                Why Businesses
              </span>
              <br />
              <span className="text-foundation-black dark:text-neutral-secondary">
                are choosing{" "}
              </span>
              <span className="text-brand-primary">cNGN</span>
              <span className="text-foundation-black dark:text-neutral-secondary">
                .
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Smart money and businesses are adopting cNGN to streamline
              payments, enhance cross-border trade, and leverage the speed and
              transparency of blockchain technology.
            </p>
            <Button size="lg" className="rounded-full font-semibold">
              GET STARTED
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="relative bg-neutral-secondary dark:bg-brand-primary-dark/20 p-6 rounded-3xl"
            >
              <div className="space-y-6">
                <BusinessCard
                  title={benefit.title}
                  iconHeader={benefit.icon}
                  desc={benefit.description}
                  iconDesc={benefit.iconDesc}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyBusinessesSection;
