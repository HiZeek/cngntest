import React from "react";

import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import ContentCard, {
  LegalEmphasisParagraph,
  LegalHeading,
  LegalParagraph,
} from "@/components/layout/ContentCard";
import HeaderCard from "@/components/layout/HeaderCard";

const TermsAndConditionPage = () => {
  return (
    <div>
      <HeaderCard title="Terms And Condition" />

      <ContentCard>
        <LegalParagraph>
          The information provided by Africa Stablecoin Consortium
          (&quot;WrappedCBDC Limited&apos; we&apos;, &apos;us&apos;, or
          &apos;our&apos;) on http://www.asc.africa (the &apos;Site&apos;) and
          our mobile application is for general informational purposes only. All
          information on the Site and our mobile application is provided in good
          faith, however, we make no representation or warranty of any kind,
          express or implied, regarding the accuracy, adequacy, validity,
          reliability, availability, or completeness of any information on the
          Site or our mobile application.
        </LegalParagraph>

        <LegalEmphasisParagraph>
          Under no circumstance shall we have any liability to you for any loss
          or damage of any kind incurred as a result of the use of the site or
          our mobile application or reliance on any information provided on the
          site and our mobile application. Your use of the site and our mobile
          application and your reliance on any information on the site and our
          mobile application is solely at your own risk.
        </LegalEmphasisParagraph>

        <LegalHeading>EXTERNAL LINKS DISCLAIMER</LegalHeading>

        <LegalParagraph>
          The Site and our mobile application may contain (or you may be sent
          through the Site or our mobile application) links to other websites or
          content belonging to or originating from third parties or links to
          websites and features in banners or other advertising. Such external
          links are not investigated, monitored, or checked for accuracy,
          adequacy, validity, reliability, availability, or completeness by us.
          WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR
          THE ACCURACY OR RELIABILITY OF ANY INFORMATION OFFERED BY THIRD-PARTY
          WEBSITES LINKED THROUGH THE SITE OR ANY WEBSITE OR FEATURE LINKED IN
          ANY BANNER OR OTHER ADVERTISING. WE WILL NOT BE A PARTY TO OR IN ANY
          WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION BETWEEN YOU AND
          THIRD-PARTY PROVIDERS OF PRODUCTS OR SERVICES.
        </LegalParagraph>
      </ContentCard>

      <NewsletterSignup />
    </div>
  );
};

export default TermsAndConditionPage;
