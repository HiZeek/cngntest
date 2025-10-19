import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Container from "../ui/Container";

const ExchangesHero = () => {
  return (
    <section className="relative min-h-[90vh] bg-brand-primary dark:bg-brand-primary-dark flex items-center overflow-hidden">
      <Container className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-1 py-1 pr-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
              <span className="bg-brand2-primary text-white py-1.5 px-4 text-sm font-semibold rounded-full">
                cNGN
              </span>
              <span className="text-sm font-medium text-white">Exchange</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
              Power Instant Naira Settlement For Your Users
            </h1>

            <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl">
              cNGN enables exchanges to offer real-time, stable, and low-cost
              access to the Naira. By integrating cNGN, platforms unlock
              seamless on/off ramps, reduced settlement friction, and 24/7
              liquidity — all without relying on traditional banking rails.
            </p>

            <Button
              size="lg"
              className="rounded-full px-8 py-3 h-auto text-base font-semibold bg-white text-brand-primary hover:bg-neutral-secondary hover:shadow-lg hover:shadow-white/25 hover:scale-[1.02] transition-all uppercase"
            >
              Mint cNGN
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="hidden xl:block relative">
            <div className="relative w-full h-[500px]">
              <Image
                src="/assets/images/exchangesHeroImage.png"
                alt="Network connections"
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
};

export default ExchangesHero;
