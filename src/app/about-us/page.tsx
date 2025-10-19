import AboutHero from "@/components/aboutUs/AboutHero";
import Consortium from "@/components/aboutUs/Consortium";
import FAQSection from "@/components/landingPage/FAQ";
import React from "react";
import { faqs } from "../utils";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";

const AboutUsPage = () => {
  return (
    <div>
      <AboutHero />

      <Consortium />

      <FAQSection faqs={faqs} />

      <NewsletterSignup />
    </div>
  );
};

export default AboutUsPage;
