import BuildHero from "@/components/Build/BuildHero";
import DevelopersTools from "@/components/Build/DeveloperTools";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import React from "react";

const BuildPage = () => {
  return (
    <div>
      <BuildHero />

      <DevelopersTools />

      <NewsletterSignup />
    </div>
  );
};

export default BuildPage;
