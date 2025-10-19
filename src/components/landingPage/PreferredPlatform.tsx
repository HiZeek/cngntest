"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { platforms } from "@/app/utils";
import Image from "next/image";

const PreferredPlatformSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-brand-primary-dark/20  overflow-hidden">
      <Container>
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-tight mb-6">
            <span className="text-foundation-black dark:text-neutral-secondary">
              Get{" "}
            </span>
            <span className="text-brand-primary">cNGN</span>
            <span className="text-foundation-black dark:text-neutral-secondary">
              {" "}
              on Your
            </span>
            <br />
            <span className="text-foundation-black dark:text-neutral-secondary">
              Preferred Platform
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get started with platforms that support direct access
            <br className="hidden sm:block" />
            to cNGN for individuals and businesses.
          </p>
        </div>

        <div
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className={`
                relative group h-80 rounded-sm p-6 flex flex-col justify-between cursor-pointer
                ${platform.backgroundColor} ${platform.textColor}
                transition-all duration-500 ease-out hover:shadow-xl
              
              `}
            >
              <div className="space-y-12">
                <div className="flex items-center gap-2">
                  <Image
                    src={platform.logo}
                    alt={`${platform.name} logo`}
                    width={32}
                    height={32}
                    className="h-8 lg:h-12 lg:w-12 object-contain"
                    style={{
                      filter: platform.logoFilter,
                    }}
                  />
                  <span className="text-xl font-bold">{platform.name}</span>
                </div>

                <p className="text-lg leading-relaxed opacity-90">
                  {platform.description}
                </p>
              </div>

              <div className="mt-auto">
                {isHovered ? (
                  <button
                    className={`
                  inline-flex items-center gap-2 px-4 py-2 underline transition-all duration-300
                  text-sm font-medium 
                  ${platform.ctaStyle}
                `}
                  >
                    <span>{platform.ctaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <Image
                    src="/assets/icon/longArrow.svg"
                    alt={`${platform.name} logo`}
                    width={32}
                    height={32}
                    className="h-8 lg:h-12 lg:w-12 "
                    style={{
                      filter: platform.logoFilter,
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PreferredPlatformSection;
