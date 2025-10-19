"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { codeExamples } from "@/app/utils";

const PlugAndPlayCard = () => {
  const [activeTab, setActiveTab] = useState("SDK");

  const tabs = [
    { id: "SDK", label: "SDK", icon: "/assets/icon/code.svg" },
    { id: "BRIDGE", label: "BRIDGE", icon: "/assets/icon/bridge.svg" },
    { id: "SWAP", label: "SWAP", icon: "/assets/icon/swap.svg" },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-foundation-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="space-y-6 p-4 md:p-8 xl:p-20 bg-neutral-secondary dark:bg-brand-primary-dark/20">
            <h2 className="xl:max-w-sm text-3xl sm:text-4xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
              Plug And Play Resources
            </h2>

            <p className="xl:max-w-sm text-sm text-muted-foreground leading-relaxed">
              We Provide Comprehensive Resources And Developer Tools To
              Facilitate Seamless CNGN Integration.
            </p>

            <Button
              size="lg"
              className="rounded-full px-8 py-4 h-auto text-sm font-semibold bg-brand-primary hover:bg-brand-primary/90 text-white uppercase tracking-wide"
            >
              Developer Resources
            </Button>
          </div>

          <div className="mt-4 xl:-ml-9 xl:mt-0 xl:min-h-[28rem] bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark rounded-4xl p-6 sm:p-8 overflow-hidden">
            <div className="flex gap-2 mb-6 bg-brand-primary/50 backdrop-blur-sm border border-white/20 rounded-2xl p-2">
              {tabs.map((tab) => {
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-brand-primary-dark/20 text-white"
                        : "text-white/70 hover:text-white hover:bg-brand-primary/30"
                    }`}
                  >
                    <Image
                      src={tab.icon}
                      alt=""
                      width={8}
                      height={8}
                      className="w-4 h-4"
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-sm ">
              <pre className="text-white/90 whitespace-pre-wrap break-words">
                {codeExamples[activeTab as keyof typeof codeExamples]}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlugAndPlayCard;
