import React from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const GetCngnHero = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-neutral-secondary dark:bg-foundation-primary">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full flex flex-col xl:flex-row gap-5 md:gap-0 md:justify-between items-center">
          <div className="w-full ">
            <h1 className="md:max-w-xl text-4xl sm:text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
              Get <span className="text-brand-primary">cNGN</span> on Your
              Preferred Platform
            </h1>
          </div>

          <div className="xl:max-w-sm w-full space-y-8">
            <p className="max-w-lg text-lg text-muted-foreground leading-relaxed">
              Get started with platforms that support direct access to cNGN for
              individuals and businesses.
            </p>

            <Button
              size="lg"
              className="w-full sm:w-auto rounded-full px-8 py-3 h-auto text-xs font-semibold bg-brand-primary hover:bg-brand-primary/90 text-white uppercase tracking-wide"
            >
              <Search className="w-5 h-5" />
              Search for an Exchange
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetCngnHero;