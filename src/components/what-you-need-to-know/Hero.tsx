import Image from "next/image";
import React from "react";
import Container from "../ui/Container";

const Hero = () => {
  return (
    <Container className="w-full flex flex-col lg:flex-row items-start">
      <div className="mt-8 lg:mt-20 mb-20 lg:mb-0 w-full space-y-6">
        <h1 className="lg:hidden text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight">
          <span>What</span>
          <br />
          <span>You Need</span>
          <br />
          <span>To </span>
          <span className="text-brand-primary">Know!</span>
        </h1>

        <h1 className="hidden lg:block text-5xl md:text-7xl xl:text-[7.5rem] font-extrabold leading-tight">
          <span>What You Need To</span>
          <span className="text-brand-primary"> Know!</span>
        </h1>

        <p className="text-base md:text-lg lg:text-xl max-w-xl">
          Key details to help you understand the process and requirements for
          onboarding and accessing cNGN.
        </p>
      </div>

      <div className="relative mt-5 hidden lg:flex justify-center items-center">
        <div className="relative w-full h-full flex justify-center items-center">
          <Image
            src="/assets/images/hanging_icons.png"
            alt="hanging icons"
            width={763}
            height={569}
            className="object-contain"
            unoptimized
            priority
          />
        </div>
      </div>
    </Container>
  );
};

export default Hero;
