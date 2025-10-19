"use client";

import React from "react";
import Container from "@/components/ui/Container";
import NewsletterSignupCard from "../layout/NewsletterSignupCard";

const NewsletterSignup = () => {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <Container>
        <NewsletterSignupCard
          description_primary="Don't want to miss"
          description_secondary=" anything?"
          cta_text_primary="Join our Telegram community"
          cta_text_secondary="SUBSCRIBE"
        />
      </Container>
    </section>
  );
};

export default NewsletterSignup;
