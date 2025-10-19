"use client";

import React, { useState } from "react";
import { Download, ArrowUp, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import { useCases } from "@/app/utils";
import Wave from "../../../public/assets/images/waveTop.svg";
import WaveDark from "../../../public/assets/images/waveTopDark.svg";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Icons } from "../ui/icon";

const UseCases = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === "dark";

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % useCases.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + useCases.length) % useCases.length);
  };

  return (
    <section className="relative py-16 sm:py-24 bg-white dark:bg-foundation-primary dark:bg-[url('/assets/images/darkbg.png')] bg-cover bg-center">
      <div className="absolute top-0 left-0 right-0">
        <Image src={isDark ? WaveDark : Wave} alt="wave" />
      </div>
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-12 sm:mb-16">
          <div className="mb-8 sm:mb-0">
            <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-neutral-disabled dark:border-white mb-6">
              <span className="bg-brand-primary py-[3px] px-2.5 text-xs font-medium text-white rounded-full TTHoves">
                cNGN
              </span>
              <span className="text-xs font-medium text-neutral-tertiary-text dark:text-white BasisGro">
                USECASE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[50px] text-black dark:text-white font-extrabold font-display leading-tight max-w-[630px] w-full">
              Practical Use Cases Driving{" "}
              <span className="text-brand-primary">cNGN</span> Adoption
            </h2>
          </div>

          <Button
            size="lg"
            className="rounded-full text-sm font-medium text-white btn-shadow"
          >
            <Icons.download />
            USE CASE DOCUMENT
          </Button>
        </div>

        <div className="hidden lg:grid lg:grid-cols-4 gap-6 mb-8">
          {useCases.map((useCase) => (
            <div
              key={useCase.id}
              className={`${useCase.bgColor} ${useCase.textColor} shadow-sm rounded-[10px] py-6 px-3 lg:h-100 xl:h-110 flex flex-col justify-between transition-all duration-300 use-cases-bg`}
            >
              <div>
                <div
                  className={`inline-block px-[14px] py-3 border ${useCase.borderColor} rounded-full mb-6 BasisGro`}
                >
                  <span className="text-xs font-medium">{useCase.tag}</span>
                </div>
                <h3 className="text-2xl md:text-4xl xl:text-[44px] font-medium mb-4 leading-tight">
                  {useCase.title}
                </h3>
              </div>
              <ul className="list-disc TTHoves space-y-3 ml-5">
                {useCase.features.map((feature, idx) => (
                  <li key={idx} className="text-sm leading-relaxed">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:hidden">
          <div className="flex gap-2 mb-8">
            {useCases.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-brand-primary w-8"
                    : "bg-neutral-tertiary"
                }`}
              />
            ))}
          </div>

          <div className="relative">
            <div
              className={`${useCases[currentSlide].bgColor} ${useCases[currentSlide].textColor} shadow-sm rounded-2xl p-6 sm:p-8 min-h-[400px] flex flex-col justify-between relative`}
            >
              <div className="absolute top-4 right-4 sm:hidden">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUp className="w-5 h-5" />
                </div>
              </div>

              <div>
                <div
                  className={`inline-block px-3 py-1.5 border ${useCases[currentSlide].borderColor} rounded-full mb-6`}
                >
                  <span className="text-sm font-medium">
                    {useCases[currentSlide].tag}
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
                  {useCases[currentSlide].title}
                </h3>
              </div>

              <div className="space-y-4">
                {useCases[currentSlide].features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-current mt-2 flex-shrink-0" />
                    <span className="text-base leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button size="lg" className="w-fit rounded-full font-semibold">
              <Download className="w-5 h-5" />
              USE CASE DOCUMENT
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="rounded-2xl w-[79px]"
            disabled={currentSlide === 0}
          >
            <ArrowLeft strokeWidth={3} className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="rounded-2xl w-[79px]"
            disabled={currentSlide === useCases.length - 1}
          >
            <ArrowRight strokeWidth={3} />
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default UseCases;
