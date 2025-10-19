"use client";

import React from "react";

import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import Hero from "@/components/what-you-need-to-know/Hero";
import VerificationGuide from "@/components/layout/VerificationGuide";
import FAQSection from "@/components/landingPage/FAQ";
import { faqs } from "../utils";

const WhatYouNeedToKnowPage = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-neutral-secondary dark:bg-brand-primary-dark/20 flex items-center justify-center py-12">
        <Hero />
      </div>

      <VerificationGuide />

      <FAQSection faqs={faqs} />

      <NewsletterSignup />
    </div>
  );
};

export default WhatYouNeedToKnowPage;
