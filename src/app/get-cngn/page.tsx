import GetCngnHero from "@/components/getCngn/GetCngnHero";
import PlatformsGrid from "@/components/getCngn/PlatformsGrid";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import React from "react";

const GetCngnPage = () => {
  return (
    <div>
      <GetCngnHero />

      <PlatformsGrid />

      <NewsletterSignup/>

    </div>
  );
};

export default GetCngnPage;
