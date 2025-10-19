import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const FintechHero = () => {
  return (
    <section className="relative min-h-[90vh] bg-brand-primary dark:bg-brand-primary-dark flex items-center overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:justify-between items-end gap-12">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-1 py-1 pr-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
              <span className="bg-brand2-primary text-white py-1.5 px-4 text-sm font-semibold rounded-full">
                cNGN
              </span>
              <span className="text-sm font-medium text-white">Fintech</span>
            </div>

            <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
              Build Financial Products With Onchain Naira
            </h1>

            <p className="max-w-lg text-base text-white/90 leading-relaxed ">
              Fintechs can integrate cNGN as native infrastructure for wallet
              apps, savings tools, neobanks, and onchain financial services.
              With powerful APIs, oracles, and bridges, cNGN unlocks
              programmable Naira liquidity for local and global innovation.
            </p>

            <Button
              size="lg"
              className="rounded-full px-8 py-3 h-auto text-base font-semibold bg-white text-brand-primary hover:bg-neutral-secondary hover:shadow-lg hover:shadow-white/25 hover:scale-[1.02] transition-all uppercase"
            >
              Mint cNGN
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/assets/images/fintech_hero.png"
                  alt="cNGN"
                  width={250}
                  height={250}
                  className="w-64 h-64"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.5) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
        }}
      />
    </section>
  );
};

export default FintechHero;
