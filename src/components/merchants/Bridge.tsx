"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { MoveRight } from "lucide-react";

const chains = [
  { value: "Ethereum", icon: "/assets/icon/ethereum.svg", label: "Ethereum" },
  { value: "BNB Chain", icon: "/assets/icon/bnb.svg", label: "BNB Chain" },
  { value: "Polygon", icon: "/assets/icon/polygon.svg", label: "Polygon" },
];

const Bridge = () => {
  const [fromChain, setFromChain] = useState("Ethereum");
  const [toChain, setToChain] = useState("BNB Chain");
  const [amount, setAmount] = useState("");
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const selectedFromChain =
    chains.find((chain) => chain.value === fromChain) || chains[0];
  const selectedToChain =
    chains.find((chain) => chain.value === toChain) || chains[1];

  return (
    <section className="py-16 sm:py-24 bg-transparent dark:bg-foundation-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="space-y-8 bg-neutral-secondary dark:bg-foundation-primary p-20 rounded-4xl">
            <h2 className="text-4xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
              Bridge <span className="text-brand-primary">cNGN</span>
              <br />
              Across Chains
              <br />
              Instantly
            </h2>

            <p className="text-base text-neutral-inverse-primary dark:text-neutral-secondary/80 leading-relaxed max-w-lg">
              Connect Your Wallet Across Chains Using The cNGN Bridge To Accept
              Or Transfer cNGN Across Supported Blockchains.
            </p>

            <div>
              <Button
                size="lg"
                className="rounded-full px-10 py-3 h-auto text-base font-semibold bg-brand-primary hover:bg-brand-primary/90 text-white transition-all uppercase tracking-wide"
              >
                Developer Resources
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark rounded-3xl p-8 sm:p-10 shadow-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/20 rounded-lg flex items-center justify-center">
                  <Image
                    src={"/assets/icon/bridge.svg"}
                    alt="bridge_icon"
                    width={20}
                    height={20}
                    className="w-4 h-4"
                  />
                </div>
                <h3 className="text-sm font-bold text-white">BRIDGE</h3>
              </div>

              <p className="max-w-xs text-white/90 text-base mb-8">
                connect your wallet and move cNGN across all wallets
              </p>

              <div className="space-y-1">
                <div className="space-y-3 ">
                  <p className="text-white/80 text-sm font-medium">
                    1. Connect Wallet
                  </p>
                  <Button
                    onClick={() => setIsWalletConnected(!isWalletConnected)}
                    className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-sm py-6 text-base font-semibold transition-all"
                  >
                    {isWalletConnected
                      ? "Wallet Connected ✓"
                      : "Connect Wallet"}
                  </Button>
                  <p className="text-white/60 text-xs">
                    Securely Connect Your Wallet To Get Started.
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <div className="w-full h-0.5 bg-white/10 "></div>
                </div>

                <div className="space-y-3">
                  <p className="text-white/80 text-sm font-medium">
                    2. Select Chains
                  </p>

                  <div className="flex flex-col lg:flex-row gap-4">
                    <Select value={fromChain} onValueChange={setFromChain}>
                      <SelectTrigger className="w-full bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl px-4 py-4 hover:bg-white/15 transition-all h-auto">
                        <SelectValue>
                          <div className="flex items-center gap-3">
                            <Image
                              src={selectedFromChain.icon}
                              alt={selectedFromChain.label}
                              width={16}
                              height={16}
                              className="w-4 h-4"
                            />
                            <span>{selectedFromChain.label}</span>
                          </div>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="bg-brand-primary-dark border border-white/20 text-white">
                        {chains.map((chain) => (
                          <SelectItem
                            key={chain.value}
                            value={chain.value}
                            className="hover:bg-white/10 focus:bg-white/10 focus:text-white cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <Image
                                src={chain.icon}
                                alt={chain.label}
                                width={16}
                                height={16}
                                className="w-4 h-4"
                              />
                              <span>{chain.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex items-center justify-center">
                      <MoveRight className="text-white"/>
                    </div>

                    <Select value={toChain} onValueChange={setToChain}>
                      <SelectTrigger className="w-full bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl px-4 py-4 hover:bg-white/15 transition-all h-auto col-start-2">
                        <SelectValue>
                          <div className="flex items-center gap-3">
                            <Image
                              src={selectedToChain.icon}
                              alt={selectedToChain.label}
                              width={16}
                              height={16}
                              className="w-4 h-4"
                            />
                            <span>{selectedToChain.label}</span>
                          </div>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="bg-brand-primary-dark border border-white/20 text-white">
                        {chains.map((chain) => (
                          <SelectItem
                            key={chain.value}
                            value={chain.value}
                            className="hover:bg-white/10 focus:bg-white/10 focus:text-white cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <Image
                                src={chain.icon}
                                alt={chain.label}
                                width={16}
                                height={16}
                                className="w-4 h-4"
                              />
                              <span>{chain.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <p className="text-white/60 text-xs">Balance: 0 cNGN</p>
                </div>

                 <div className="flex justify-center py-2">
                  <div className="w-full h-0.5 bg-white/10 "></div>
                </div>

                <div className="space-y-3">
                  <p className="text-white/80 text-sm font-medium">
                    3. Enter Transfer Details
                  </p>

                  <div className="relative">
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Amount to Bridge"
                      className="w-full bg-white/10 backdrop-blur-sm text-white placeholder:text-white/40 border border-white/20 rounded-xl px-4 py-4 hover:bg-white/15 focus:bg-white/15 focus:border-white/40 transition-all outline-none"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-sm font-medium transition-colors">
                      Max amount
                    </button>
                  </div>

                  <p className="text-white/60 text-xs">Balance: 0 cNGN</p>
                </div>

                 <div className="flex justify-center py-2">
                  <div className="w-full h-0.5 bg-white/10 "></div>
                </div>

                <div className="space-y-3">
                  <p className="text-white/80 text-sm font-medium">
                    4. Initiate Bridge
                  </p>

                  <Button
                    disabled={!isWalletConnected || !amount}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-xl py-6 text-base font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Bridge Now
                  </Button>

                  <p className="text-white/60 text-xs text-center">
                    Please Ensure You&apos;re Connected To The Correct Network
                    Before Bridging
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bridge;
