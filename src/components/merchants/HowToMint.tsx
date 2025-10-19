"use client";

import React from "react";
import VerificationGuide from "../layout/VerificationGuide";

const HowToMint = () => {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-foundation-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center ">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-4">
            How to Mint cNGN
          </h2>
          <p className="text-base text-muted-foreground">
            <span className="font-semibold">Note:</span> Only Verified And
            Onboarded Users On CNGN Dashboard Can Mint And Burn.
          </p>
        </div>
      </div>
      <VerificationGuide merchant />
    </section>
  );
};

export default HowToMint;
