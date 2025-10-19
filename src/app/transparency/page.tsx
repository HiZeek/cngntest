import FAQSection from "@/components/landingPage/FAQ";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import AuditReport from "@/components/Transparency/AuditReport";
import SmartContractAudit from "@/components/Transparency/SmartContractAudit";
import TransparencyHero from "@/components/Transparency/TransparencyHero";
import TransparencyReserves from "@/components/Transparency/TransparencyReserves";
import Whitepaper from "@/components/Transparency/Whitepaper";
import React from "react";

const TransparencyPage = () => {
  return (
    <div>
      <TransparencyHero />

      <TransparencyReserves />

      <AuditReport />

      <SmartContractAudit />

      <Whitepaper />

      <FAQSection />

      <NewsletterSignup />
    </div>
  );
};

export default TransparencyPage;
