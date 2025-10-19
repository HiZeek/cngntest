import FaqHero from "@/components/faq/FaqHero";
import FAQSection from "@/components/landingPage/FAQ";
import React from "react";
import { faqsByCategory } from "../utils";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";

const FaqPage = () => {
  return (
    <div>
      <FaqHero />

      <FAQSection isFullPage={true} faqsByCategory={faqsByCategory} />

      <NewsletterSignup/>
    </div>
  );
};

export default FaqPage;
