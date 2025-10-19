import BrandAssetsHero from "@/components/BrandAssets/BrandAssetsHero";
import BrandOverview from "@/components/BrandAssets/BrandOverview";
import ColorPallete from "@/components/BrandAssets/ColorPallete";
import TokenMapping from "@/components/BrandAssets/TokenMapping";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import React from "react";

const BrandAssetPage = () => {
  return (
    <div>
      <BrandAssetsHero />

      <BrandOverview/>

      <ColorPallete/>

      <TokenMapping/>

      <NewsletterSignup/>
    </div>
  );
};

export default BrandAssetPage;
