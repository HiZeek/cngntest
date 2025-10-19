import ExchangesHero from "@/components/exchanges/ExchangesHero";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import ExchangesCard from "@/components/layout/ExchangesCard";
import PartnershipOpportunitiesCard from "@/components/layout/PartnershipOpportunitesCard";
import PlugAndPlayCard from "@/components/layout/PlugAndPlayCard";
import React from "react";

const ExchangesPage = () => {
  return (
    <div>
      <ExchangesHero />

      <ExchangesCard titleOne="cNGN" titleTwo="Value to Exchanges"/>

      <PartnershipOpportunitiesCard />

      <PlugAndPlayCard />

      <NewsletterSignup />
    </div>
  );
};

export default ExchangesPage;
