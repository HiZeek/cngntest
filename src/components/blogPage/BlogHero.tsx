import Image from "next/image";
import React from "react";
import Container from "../ui/Container";

const BlogHero = () => {
  return (
    <section className="relative min-h-[70vh] dark:bg-gradient-to-b dark:from-brand-primary-dark/20 dark:to-brand-primary-dark/10 flex items-center overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              <span className="text-foundation-black dark:text-neutral-secondary">
                Explore the{" "}
              </span>
              <span className="text-brand-primary">cNGN</span>
              <span className="text-foundation-black dark:text-neutral-secondary">
                {" "}
                Blog:
              </span>
              <span className="text-muted-foreground font-medium">
                {" "}
                Your Source for the Latest in Blockchain Technology and Global
                Finance Trends
              </span>
            </h1>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <Image
              src="/assets/images/blogHeroImage.png"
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

      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand2-primary/5 rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(136, 89, 235, 0.5) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
        }}
      />
    </section>
  );
};

export default BlogHero;
