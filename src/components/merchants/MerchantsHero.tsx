import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const MerchantsHero = () => {
  return (
    <section className="relative min-h-[90vh] bg-brand-primary dark:bg-brand-primary-dark flex items-center overflow-hidden">
      <div className="hidden lg:block absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 space-y-8">
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
            src="/assets/icon/base.svg"
            alt=""
            width={48}
            height={48}
            className="w-20 h-20"
            unoptimized
          />
        </div>
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
             src="/assets/icon/bnb.svg"
            alt=""
            width={48}
            height={48}
           className="w-20 h-20"
            unoptimized
          />
        </div>
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
             src="/assets/icon/polygon.svg"
            alt=""
            width={48}
            height={48}
           className="w-20 h-20"
            unoptimized
          />
        </div>
      </div>

      <div className="hidden lg:block absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 space-y-8">
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
            src="/assets/icon/cngn.svg"
            alt="cNGN"
            width={80}
            height={80}
            className="w-20 h-20"
            unoptimized
          />
        </div>
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
             src="/assets/icon/bantu.svg"
            alt=""
            width={48}
            height={48}
           className="w-20 h-20"
            unoptimized
          />
        </div>
        <div className="py-9 px-12 bg-brand-primary-dark/30 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
          <Image
             src="/assets/icon/ethereum.svg"
            alt=""
            width={48}
            height={48}
           className="w-20 h-20"
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24 text-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-1 py-1 pr-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <span className="bg-semantic-success-primary text-white py-1.5 px-4 text-sm font-semibold rounded-full">
              cNGN
            </span>
            <span className="text-sm font-medium text-white">Merchants</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight max-w-4xl mx-auto">
            Accept Stable Digital Payments, Settle In Naira
          </h1>

          <p className="text-lg text-white/90 leading-relaxed max-w-3xl mx-auto">
            Merchants can now accept digital payments in cNGN — a fully backed,
            stable, and programmable form of Naira. Integration is simple,
            whether through your existing payment stack or via cNGN partners.
          </p>

          <Button
            size="lg"
            className="rounded-full px-8 py-3 h-auto text-base font-semibold bg-white text-brand-primary hover:bg-neutral-secondary hover:shadow-lg hover:shadow-white/25 hover:scale-[1.02] transition-all uppercase"
          >
            Mint cNGN
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="absolute top-20 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
};

export default MerchantsHero;
