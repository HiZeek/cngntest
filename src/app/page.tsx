import FAQ from "@/components/landingPage/FAQ";
import Hero from "@/components/landingPage/Hero";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import PreferredPlatform from "@/components/landingPage/PreferredPlatform";
import ProofOfReserve from "@/components/landingPage/ProofOfReserve";
import TrustedPartners from "@/components/landingPage/TrustedPartners";
import UnlockingOpportunities from "@/components/landingPage/UnlockingOpportunities";
import UseCases from "@/components/landingPage/UseCases";
import WhyBusinesses from "@/components/landingPage/WhyBusinesses";
import { faqs } from "./utils";

export default function Home() {
  return (
    <section>
      <Hero />

      <UseCases />

      <TrustedPartners />

      <ProofOfReserve />

      <UnlockingOpportunities />

      <WhyBusinesses />

      <PreferredPlatform />

      <FAQ faqs={faqs} />

      <NewsletterSignup />
    </section>
  );
}
