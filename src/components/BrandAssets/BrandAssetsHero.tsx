import React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const BrandAssetsHero = () => {
  return (
    <section className="relative min-h-[70vh] bg-brand-primary dark:bg-brand-primary/10 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <Image
          src="/assets/images/cngn_bg.png"
          alt="cNGN background logo"
          width={400}
          height={400}
          className="w-88 h-88 object-contain"
          unoptimized
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/20 to-brand-primary/40" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Download cNGN Brand Assets
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-12">
          Access our official logos, color palette, and usage guidelines to
          maintain consistency and clarity in representing cNGN
        </p>

        <Button
          size="lg"
          className="bg-white text-brand-primary hover:bg-neutral-secondary hover:shadow-lg hover:shadow-white/25 hover:scale-[1.02] transition-all rounded-full font-semibold text-base sm:text-lg px-8 py-3 h-auto uppercase tracking-wide"
        >
          <Download className="w-5 h-5" />
          Download Brand Assets
        </Button>
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
};

export default BrandAssetsHero;
