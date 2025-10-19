"use client";
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Wave from "../../../public/assets/images/wave.svg";
import WaveDark from "../../../public/assets/images/waveDark.svg";
import { useTheme } from "next-themes";

const HeroSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <section
      className="relative min-h-[calc(100vh-106px)] bg-white dark:bg-foundation-primary dark:bg-[url('/assets/images/darkbg.png')]
    bg-cover bg-center flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-neutral-disabled dark:border-white bg-white/5 mb-8">
          <p className="bg-semantic-success-bold text-xs text-white py-[3px] px-2.5 rounded-full">
            cNGN
          </p>
          <span className="BasisGro text-xs font-medium text-neutral-tertiary-text dark:text-white ">
            Complaint Naira Stablecoin
          </span>
        </div>

        <div className="space-y-4 mb-8">
          <h1 className="text-foundation-black dark:text-neutral-secondary text-5xl sm:text-6xl md:text-7xl lg:text-[140px] font-extrabold tracking-tight font-display">
            <span>Money Is</span>
            <br />
            <span>Global</span>
          </h1>
        </div>

        <p className="font-medium text-sm sm:text-base text-neutral-tertiary-text dark:text-white max-w-2xl mx-auto leading-relaxed mb-12">
          cNGN is a reliable and secure settlement rail with universal access,
          <br className="hidden sm:block" />
          opening doors to financial inclusion for billions across continents.
        </p>

        <Button
          size="lg"
          className="w-[168px] group rounded-full font-semibold text-white dark:text-brand-primary dark:bg-white text-lg px-8 py-3 h-auto hover:shadow-lg hover:shadow-brand-primary/25 hover:scale-[1.02] btn-shadow"
        >
          MINT cNGN
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </Button>

        {/* <div className="relative">
          <div className="absolute inset-0 -top-32 -bottom-32 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <Image
              src="/assets/images/wave_hero.png"
              alt=""
              className="w-full h-full object-contain opacity-20 dark:opacity-10"
            />
          </div>

          
        </div> */}
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand2-primary/5 rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(71, 211, 129, 0.5) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0">
        <Image src={isDark ? WaveDark : Wave} alt="wave" />
      </div>
    </section>
  );
};

export default HeroSection;
