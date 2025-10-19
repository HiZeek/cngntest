"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import { partners } from "@/app/utils";
import Image from "next/image";
import { useTheme } from "next-themes";

const TrustedPartners = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const duplicatedPartners = [...partners, ...partners];

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <section
      className={`py-16 sm:py-20 overflow-hidden dark:bg-foundation-primary ${
        !isDark ? "top-nav" : ""
      }`}
    >
      <Container>
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-white text-base sm:text-xl leading-relaxed max-w-[750px] w-full mx-auto font-medium">
            Trusted by innovators building the future of finance across Africa:
            from Fintechs, exchanges, to global infrastructure providers and
            networks.
          </p>
        </div>

        <div className="relative">
          <div className="flex items-center gap-8 sm:gap-12 animate-scroll">
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-12 sm:h-16 w-24 sm:w-32 opacity-70 hover:opacity-100 transition-opacity duration-300"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={partner.w}
                  height={partner.h}
                  className="max-w-full max-h-full object-contain filter brightness-0 invert"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 5s linear infinite;
        }

        /* Pause animation on hover */
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustedPartners;
