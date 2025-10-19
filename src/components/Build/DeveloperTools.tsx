import React from "react";
import { Button } from "@/components/ui/button";

const DevelopersTools = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-neutral-secondary dark:bg-foundation-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-foundation-black dark:bg-foundation-alternate dark:border-5 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-tertiary dark:border-neutral-secondary mb-6">
                <span className="text-xs font-mono text-neutral-secondary">
                  SDK (Software Development Kits)
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                Quickstart Tools For Seamless{" "}
                <span className="text-brand-primary">cNGN</span> Integration
              </h2>

              <p className="max-w-sm text-neutral-secondary text-base leading-relaxed">
                Access language-specific SDKs to onboard cNGN into your wallets,
                apps, or payment flows in minutes.
              </p>
            </div>

            <div className="space-y-6">
              <ul className="space-y-3 text-neutral-secondary list-disc list-inside marker:text-neutral-secondary">
                <li className="pl-1">
                  Prebuilt functions for wallet generation, transactions,
                  virtual accounts and balance checks
                </li>
                <li className="pl-1">SDKs available for instant deployment</li>
                <li className="pl-1">
                  Sandbox environment for testing before going live
                </li>
                <li className="pl-1">
                  Well-documented code samples and use cases
                </li>
                <li className="pl-1">
                  Lightweight and optimized for performance
                </li>
              </ul>

              <Button className="rounded-full px-3 sm:px-6 py-3 bg-transparent hover:bg-transparent h-auto text-xs md:text-sm font-mono text-white border border-brand-primary-border">
                Explore SDKs for JavaScript, Python, and more
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-foundation-alternate dark:border-5 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-primary mb-6">
                <span className="text-xs font-mono text-brand-primary">
                  Bridge
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-4 leading-tight">
                Move Assets Between Chains Seamlessly Using{" "}
                <span className="text-brand-primary">cNGN&apos;s</span>{" "}
                Cross-Chain Bridge.
              </h2>

              <p className="max-w-sm text-muted-foreground text-base leading-relaxed">
                Secure bridges to move cNGN between supported blockchains,
                enabling liquidity and composability across ecosystems.
              </p>
            </div>

            <div className="space-y-6 flex flex-col justify-between">
              <ul className="space-y-9 text-muted-foreground">
                <li className="flex flex-col md:flex-row md:items-center gap-5 md:gap-12">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl dark:text-white">•</span>
                    <span>Can use either cNGN bridge via our API</span>
                  </div>
                  <Button
                    variant="outline"
                    className="rounded-full w-fit px-6 py-2 h-auto text-sm font-semibold border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    Explore API
                  </Button>
                </li>

                <li className="flex flex-col md:flex-row md:items-center gap-5 md:gap-12">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl dark:text-white">•</span>
                    <span>
                      Can use package libraries that comes in typescript, java,
                      php and python
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    className="rounded-full w-fit px-6 py-2 h-auto text-sm font-semibold border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    Explore LIBRARY
                  </Button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-brand2-primary rounded-3xl dark:border-5 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 mb-6">
                <span className="text-xs font-mono text-white">APIs</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                Easily Connect To The{" "}
                <span className="text-brand-primary">cNGN</span> Ecosystem With
                Robust, RESTful APIs.
              </h2>

              <p className="text-white/90 text-base leading-relaxed">
                Powerful APIs for payments, transfers, and tracking
              </p>
            </div>

            <div className="space-y-6">
              <ul className="space-y-3 text-white list-disc list-inside marker:text-white">
                <li className="pl-1">
                  Endpoints for transfers, user authentication, and balance
                  retrieval
                </li>
                <li className="pl-1">
                  Supports real-time transaction monitoring
                </li>
                <li className="pl-1">
                  Built with secure auth protocols (OAuth2, JWT)
                </li>
                <li className="pl-1">
                  High uptime and rate-limiter for fair use
                </li>
                <li className="pl-1">
                  Scalable for both startups and enterprises
                </li>
              </ul>

              <Button className="rounded-full px-6 py-3 h-auto text-sm font-semibold bg-transparent hover:bg-transparent text-white border border-white/30">
                Get cNGN API access
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-brand-primary rounded-3xl dark:border-5 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 mb-6">
                <span className="text-xs font-mono text-white">
                  Price Oracle
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                Get Reliable And On-Chain NGN Price Feeds Across Supported
                Assets.
              </h2>

              <p className="text-white/90 text-base leading-relaxed">
                Real-time cNGN/Naira price and conversion rates to power
                financial logic and dApps
              </p>
            </div>

            <div className="space-y-6">
              <ul className="space-y-3 text-white list-disc list-inside marker:text-white">
                <li className="pl-1">
                  We have released a javascript price rate for NGN/USD from
                  chainlink base NGN/USD oracle price. Devs and businesses can
                  make use of
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="rounded-full px-6 py-3 h-auto text-sm font-semibold bg-transparent hover:bg-transparent text-white border border-white/30">
                  SOURCE 1
                </Button>
                <Button className="rounded-full px-6 py-3 h-auto text-sm font-semibold bg-transparent hover:bg-transparent text-white border border-white/30">
                  SOURCE 2
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopersTools;
