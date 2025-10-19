import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import ExchangesCard from "@/components/layout/ExchangesCard";
import PartnershipOpportunitiesCard from "@/components/layout/PartnershipOpportunitesCard";
import Bridge from "@/components/merchants/Bridge";
import HowToMint from "@/components/merchants/HowToMint";
import MerchantsHero from "@/components/merchants/MerchantsHero";
import Platforms from "@/components/merchants/Platforms";
import React from "react";

const MerchantsPage = () => {
  return (
    <div>
      <MerchantsHero />

      <ExchangesCard titleOne="cNGN" titleTwo="Value to Merchants" />

      <HowToMint />

      <Bridge />

      <Platforms />

      <PartnershipOpportunitiesCard/>

      <NewsletterSignup/>
    </div>
  );
};

export default MerchantsPage;
