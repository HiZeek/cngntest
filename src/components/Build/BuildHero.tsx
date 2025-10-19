import React from "react";
import Image from "next/image";
import Container from "../ui/Container";

const BuildHero = () => {
  return (
    <section className="relative min-h-[90vh] bg-brand-primary dark:bg-brand-primary/10 flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/20 to-brand-primary/40" />

      <Container className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-1 py-1 pr-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
              <span className="bg-white text-brand-primary py-1.5 px-4 text-sm font-semibold rounded-full">
                cNGN
              </span>
              <span className="text-sm font-medium text-white">
                Developer&apos;s
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white leading-tight">
                Build Fast.
              </h1>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight"
                style={{ color: "rgba(255, 255, 255, 0.5)" }}
              >
                Build secure.
              </h1>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight"
                style={{ color: "rgba(255, 255, 255, 0.3)" }}
              >
                Build on cNGN.
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-white/90 max-w-xl leading-relaxed">
              Empowering developers to seamlessly integrate Naira-backed
              stablecoin infrastructure across applications, networks,
              platforms, and ecosystems.
            </p>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full h-[400px]">
              <Image
                src="/assets/images/build_hero_image.png"
                alt="Developer illustration"
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.5) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
        }}
      />
    </section>
  );
};

export default BuildHero;
