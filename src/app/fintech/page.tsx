import FintechHero from "@/components/fintech/FIntechHero";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import ExchangesCard from "@/components/layout/ExchangesCard";
import PartnershipOpportunitiesCard from "@/components/layout/PartnershipOpportunitesCard";
import PlugAndPlayCard from "@/components/layout/PlugAndPlayCard";
import React from "react";

const FintechPage = () => {
  return (
    <div>
      <FintechHero />

      <ExchangesCard titleTwo="Stablecoin Value to Fintechs" fintech />

      <PartnershipOpportunitiesCard />

      <PlugAndPlayCard />

      <NewsletterSignup />
    </div>
  );
};

export default FintechPage;
