"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { slides } from "@/app/utils";

const PartnershipOpportunitiesCard = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  return (
    <section className="relative py-16 sm:py-24 bg-foundation-black dark:bg-foundation-black/70 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Partnership{" "}
            <span className="text-brand-primary">Opportunities</span>
          </h2>
          <p className="text-sm text-neutral-secondary">
            We Are Open To Listing, Integration, Liquidity And Co-Marketing
            Conversation.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.id}>
                  <div className="bg-neutral-inverse-primary/30 rounded-3xl p-8 sm:p-12 lg:px-12 lg:py-28 relative overflow-hidden z-30">
                    <div className="hidden lg:block absolute top-9 right-0 w-80 h-[56px]">
                      <Image
                        src="/assets/images/ribbon.png"
                        alt=""
                        fill
                        className="object-contain object-top-right"
                        unoptimized
                      />
                    </div>

                    <h3 className="text-center text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-6 leading-tight">
                      {slide.title}
                    </h3>

                    <p className="max-w-2xl mx-auto text-center text-lg sm:text-xl text-neutral-secondary leading-relaxed">
                      {slide.description}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-10 py-3 h-auto text-base font-semibold bg-transparent border-5 border-white/10 text-brand-primary hover:bg-transparent hover:text-white transition-all uppercase tracking-wide"
          >
            Proceed
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PartnershipOpportunitiesCard;
