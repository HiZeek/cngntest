"use client";

import React, { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface NewsletterSignupCardProps {
  description_primary: string;
  description_secondary: string;
  cta_text_primary: string;
  cta_text_secondary: string;
}

const NewsletterSignupCard = ({
  description_primary,
  description_secondary,
  cta_text_primary,
  cta_text_secondary,
}: NewsletterSignupCardProps) => {
  const [email, setEmail] = useState("");

  return (
    <div className="rounded-2xl bg-foundation-black dark:bg-foundation-alternate p-8 sm:p-12 lg:p-16">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div>
          <h2 className="text-4xl xl:text-5xl font-bold font-display text-white leading-tight">
            <span>{description_primary}</span>
            <span className="text-brand-primary"> {description_secondary}</span>
          </h2>
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-inverse-primary rounded-full p-3 hover:bg-neutral-inverse-secondary transition-colors duration-300 cursor-pointer group">
            <div className="flex items-center gap-2 md:gap-20">
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">

                  <Image
                    src={"/assets/icon/tg.svg"}
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
                <span className="text-sm md:text-lg text-white font-medium">
                  {cta_text_primary}
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-2">
            <div className="w-full bg-neutral-inverse-primary rounded-full py-2 px-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder="Enter email to access our newsletter updates"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-1 bg-transparent rounded-lg text-white placeholder-white/60 focus:outline-none transition-colors duration-200"
                  />
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full lg:w-fit rounded-full font-semibold px-8 whitespace-nowrap"
            >
              {cta_text_secondary}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignupCard;
