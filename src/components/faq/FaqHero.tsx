import React from "react";

const FaqHero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white dark:bg-foundation-black">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight">
          <span className="text-neutral-disabled dark:text-neutral-inverse-secondary">
            Frequently
          </span>
          <br />
          <span className="text-neutral-disabled dark:text-neutral-inverse-secondary">
            Asked{" "}
          </span>
          <span className="text-brand-primary">Questions</span>
        </h1>
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand2-primary/5 rounded-full blur-3xl" />
    </section>
  );
};

export default FaqHero;