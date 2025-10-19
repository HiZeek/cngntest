import React from "react";
import { Download, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { tokenMapping } from "@/app/utils";

const TokenMapping = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-foundation-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 ">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-6">
          Token Mapping Specification
        </h2>
        <p className="text-muted-foreground leading-relaxed text-base sm:text-lg max-w-4xl mb-12">
          cNGN logo should appear with sufficient clear space and equal visual
          weight to the partner network, ensuring both brands maintain integrity
          and recognition. Either displayed on exchanges, wallets, or
          promotional materials.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {tokenMapping.map((token) => (
            <div key={token.id} className="flex flex-col">
              <div className="bg-white dark:bg-foundation-alternate rounded-lg border border-neutral-tertiary dark:border-neutral-inverse-primary p-8 flex flex-col items-center justify-center min-h-[240px] mb-4 relative group transition-all ">
                <div className="flex-1 flex items-center justify-center w-full mb-4">
                  <div className="w-32 h-32 flex items-center justify-center">
                    <Image
                      src={token.image}
                      alt={token.name}
                      width={128}
                      height={128}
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

              <p className="text-sm text-muted-foreground font-mono font-bold text-start">
                {token.name}
              </p>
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

      <div className="w-full bg-brand-primary/15 dark:bg-neutral-900 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 md:gap-6">
            <Headphones className="w-6 h-6 text-black/90 dark:text-white/90" />

            <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              Need something custom or have questions?&nbsp;
              <a
                href="mailto:contact@cngn.io"
                className="font-medium text-brand-primary hover:underline"
              >
                Reach out to contact@cngn.io
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenMapping;
