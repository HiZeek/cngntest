"use client";

import React from "react";
import Image from "next/image";

const AboutHero = () => {
  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-foundation-black">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-9 justify-between items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
              About cNGN
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              cNGN is powered by a consortium of leading organizations working
              together to drive innovation, transparency, and adoption in
              Nigeria&apos;s digital financial ecosystem. This collaboration
              brings credibility, expertise, and a shared vision for the future
              of money.
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/images/ceo_md.png"
                alt="Uyoyo Ogedegbe - MD/CEO of cNGN"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
