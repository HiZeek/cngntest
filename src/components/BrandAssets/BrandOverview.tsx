"use client";

import React from "react";
import { Download, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { logos } from "@/app/utils";

const BrandOverview = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-foundation-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-6">
            Brand Overview
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg max-w-4xl">
            &quot;cNGN&quot; is an acronym which in full is &quot;Compliant
            Naira&quot;, and the acronym is spelled with a small letter
            &quot;c&quot;. It is the ticker of Compliant Naira stablecoin issued
            by WrappedCBDC Limited. cNGN represents trust, innovation, and the
            future of finance in Africa, and our visual identity reflects our
            commitment to stability, transparency, and seamless global
            connection.
          </p>
        </div>

        <div className="bg-semantic-info-subtle dark:bg-primary/10 rounded-sm p-6 mb-16">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <Info className="w-6 h-6 text-semantic-info-bold dark:text-brand2-primary" />
            </div>
            <p className="text-foundation-black dark:text-white text-sm sm:text-base leading-relaxed">
              By downloading and using cNGN brand assets, you agree not to alter
              or misuse them, must maintain visual integrity and clear space,
              may not imply endorsement or partnership without permission, and
              must use the assets only for appropriate, non-commercial purposes
              unless explicitly authorized
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-6">
            Logo Section
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg max-w-4xl mb-12">
            cNGN logo, composed of a distinct symbol and custom typeface, is a
            core element of our brand identity, and designed with proportional
            balance for readability, supported by a simplified icon for
            small-scale use, and must always be applied consistently with clear
            space and without distortion to preserve its integrity and
            recognition across all platforms.
          </p>

          <div className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {logos.map((logo) => (
              <div
                key={logo.id}
                className={`${logo.bgColor} dark:bg-foundation-alternate rounded-lg border border-neutral-tertiary dark:border-neutral-inverse-primary p-8 flex flex-col items-center justify-center min-h-[140px] relative group transition-all `}
              >
                <div className="flex-1 flex items-center justify-center w-full mb-4">
                  <div className="w-full h-32 flex items-center justify-center">
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      width={200}
                      height={80}
                      className="max-w-full max-h-full object-contain"
                      unoptimized
                    />
                  </div>
                </div>

                <div className="w-full flex justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-lg hover:bg-neutral-tertiary dark:hover:bg-neutral-inverse-primary transition-colors"
                  >
                    <Download className="w-5 h-5 text-foundation-black dark:text-neutral-secondary" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="rounded-full px-8 py-3 h-auto text-sm font-semibold uppercase tracking-wide border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
          >
            Download All
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BrandOverview;
