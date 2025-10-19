"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Menu, X } from "lucide-react";
import Image from "next/image";
import { blockchains } from "@/app/utils";
import { cn } from "@/lib/utils";
import Container from "../ui/Container";
import { truncateText } from "@/lib/truncateText";
import { API_BASE_URL } from "@/lib/baseUrl";

interface CirculationData {
  supply: string;
}

interface ProtocolData {
  protocol: CirculationData[];
}

const TransparencyReserves = () => {
  const [activeTab, setActiveTab] = useState("bank");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [circulationData, setCirculationData] = useState<ProtocolData>({
    protocol: [],
  });
  const [totalSupply, setTotalSupply] = useState<string>("");

  const reservesAmount =
    typeof totalSupply === "string" ? parseFloat(totalSupply) : totalSupply;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/explorer/stats`, {
          method: "GET",
        });
        const result = await response.json();

        if (result) {
          setCirculationData({
            // tokenName: result?.data.token_name,
            // reserveBreakdown: result?.data.reserve_braakdown,
            // reserveAssets: result?.data.reserved_assets,
            protocol: result.chains,
          });
          setTotalSupply(result.totals.totalSuply);
        }
      } catch (error) {
        // toast({
        //   title: "Error fetching data",
        //   description: `${error.message}`,
        // });
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const reserves = blockchains.map(() => ({
    address: "0xa8AEA66B...",
    ticker: "cNGN",
    amount: "N50,246,241.61",
  }));

  const contractAddresses = [
    "0x7923C0f6FA3d1BA6EAFCAedAaD93e737Fd22FC4F",
    "0x17CDB2a01e7a34CbB3DD4b83260B05d0274C8dab",
    "0x52828daa48C1a9A06F37500882b42daf0bE04C3B",
    "0x46C85152bFe9f96829aA94755D9f915F9B10EF5F",
    "0xa8AEA66B361a8d53e8865c62D142167Af28Af058",
    "gd6g2nt7cqhpiyha52kzhwb6onnwtsgzooltrlrasenm2vwsf6chyfrx",
    "",
  ];

  const contractAddressesLink = [
    "https://scan.assetchain.org/token/0x7923C0f6FA3d1BA6EAFCAedAaD93e737Fd22FC4F",
    "https://etherscan.io/token/0x17CDB2a01e7a34CbB3DD4b83260B05d0274C8dab",
    "https://polygonscan.com/token/0x52828daa48C1a9A06F37500882b42daf0bE04C3B",
    "https://basescan.org/token/0x46C85152bFe9f96829aA94755D9f915F9B10EF5F",
    "https://bscscan.com/token/0xa8AEA66B361a8d53e8865c62D142167Af28Af058",
    "https://explorer.bantu.network/account/GD6G2NT7CQHPIYHA52KZHWB6ONNWTSGZOOLTRLRASENM2VWSF6CHYFRX",
  ];

  return (
    <section className="bg-white dark:bg-foundation-primary py-16 sm:py-24">
      <Container>
        <div className="flex md:gap-4 mb-0">
          <div className="flex-1 bg-foundation-black/10 p-1 sm:p-1.5 pb-0 rounded-t-lg">
            <Button
              onClick={() => setActiveTab("bank")}
              variant="ghost"
              className={cn(
                "w-full px-4 sm:px-6 py-3 sm:py-4 h-auto rounded-t-lg rounded-b-none font-bold text-sm sm:text-lg tracking-wide transition-all hover:text-white hover:bg-foundation-black/90",
                activeTab === "bank"
                  ? "bg-foundation-black dark:bg-brand-primary-dark/20 text-white hover:bg-foundation-black hover:dark:bg-brand-primary-dark/20"
                  : "bg-foundation-black dark:bg-brand-primary-dark/20 text-white hover:dark:bg-brand-primary-dark/20"
              )}
            >
              <span className="flex items-center gap-1 sm:justify-between w-full">
                <span className="sm:hidden text-left text-xs">
                  TOTAL RESERVE
                </span>
                <span className="hidden sm:block text-left">
                  TOTAL RESERVE IN BANK
                </span>
                {activeTab === "bank" && <span className="ml-2">→</span>}
              </span>
            </Button>
          </div>

          <div className="flex-1 bg-foundation-black/10 p-1 sm:p-1.5 pb-0 rounded-t-lg">
            <Button
              onClick={() => setActiveTab("assets")}
              variant="ghost"
              className={cn(
                "w-full px-4 sm:px-6 py-3 sm:py-4 h-auto rounded-t-lg rounded-b-none font-bold text-sm sm:text-lg tracking-wide transition-all hover:text-white hover:bg-brand-primary/90",
                activeTab === "assets"
                  ? "bg-brand-primary dark:bg-brand-primary/80 text-white hover:bg-brand-primary hover:dark:bg-brand-primary"
                  : "bg-brand-primary dark:bg-brand-primary text-white hover:dark:bg-brand-primary"
              )}
            >
              <span className="flex items-center gap-1 sm:justify-between w-full">
                <span className="text-left text-xs sm:text-lg">
                  RESERVE ASSETS
                </span>
                {activeTab === "assets" && <span className="ml-2">→</span>}
              </span>
            </Button>
          </div>
        </div>

        {activeTab === "bank" ? (
          <div className="bg-foundation-black/10 p-1.5 pt-0 rounded-b-lg mb-8">
            <div className="bg-foundation-black dark:bg-brand-primary-dark/20 rounded-b-lg px-4 sm:px-8 py-8 sm:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-white/20 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Image
                        src={"/assets/icon/cngn_white.svg"}
                        alt="cNGN"
                        width={20}
                        height={20}
                        className="w-6 h-6 sm:w-8 sm:h-8"
                      />
                    </div>
                    <div>
                      <p className="text-neutral-tertiary dark:text-neutral-secondary/70 text-xs sm:text-sm mb-1 sm:mb-2">
                        Total amount in Reserves
                      </p>
                      <h3 className="text-neutral-tertiary dark:text-neutral-secondary text-2xl sm:text-4xl font-bold font-display">
                        {`${reservesAmount.toLocaleString()} +`}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="bg-white/20 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Image
                        src={"/assets/icon/cngn_white.svg"}
                        alt="cNGN"
                        width={20}
                        height={20}
                        className="w-6 h-6 sm:w-8 sm:h-8"
                      />
                    </div>
                    <div>
                      <p className="text-neutral-tertiary dark:text-neutral-secondary/70 text-xs sm:text-sm mb-1 sm:mb-2">
                        Amount in Naira
                      </p>
                      <h3 className="text-neutral-tertiary dark:text-neutral-secondary text-2xl sm:text-4xl font-bold font-display">
                        {reservesAmount.toLocaleString()}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-foundation-black/10 p-1.5 pt-0 rounded-b-lg mb-8">
            <div className="bg-brand-primary dark:bg-brand-primary/80 rounded-b-2xl px-4 sm:px-8 py-8 sm:py-14">
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Image
                      src={"/assets/icon/cngn_white.svg"}
                      alt="cNGN"
                      width={20}
                      height={20}
                      className="w-6 h-6 sm:w-8 sm:h-8"
                    />
                  </div>
                  <div>
                    <p className="text-white/80 text-xs sm:text-sm mb-1 sm:mb-2">
                      Naira Bills
                    </p>
                    <h3 className="text-white text-2xl sm:text-4xl font-bold font-display">
                      {`${reservesAmount.toLocaleString()} +`}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-neutral-secondary dark:bg-foundation-alternate rounded-2xl overflow-hidden">
          <div className="flex flex-row">
            <div
              className={`
                bg-brand-primary dark:bg-brand-primary/90 md:rounded-r-4xl
                transition-all duration-300 ease-in-out
                ${sidebarCollapsed ? "w-14 sm:w-16" : "w-52 sm:w-64"}
                lg:w-64
                flex-shrink-0
              `}
            >
              {/* <div className="p-3 sm:p-9 lg:p-6 border-b border-white/10"> */}
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={cn(
                      "text-white font-semibold text-sm sm:text-base lg:text-lg tracking-wide whitespace-nowrap animate-fadeIn",
                      sidebarCollapsed ? "hidden lg:block" : "block"
                    )}
                  >
                    cNGN PROTOCOLS
                  </h3>
                  <Button
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    variant="ghost"
                    size="icon"
                    className="lg:hidden text-white hover:bg-white/20 ml-auto h-8 w-8"
                    aria-label="Toggle sidebar"
                  >
                    {sidebarCollapsed ? (
                      <Menu className="w-5 h-5" />
                    ) : (
                      <X className="w-5 h-5" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="p-2 sm:p-3 lg:p-6 space-y-2">
                {blockchains.map((blockchain, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 sm:p-2.5 lg:p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex-shrink-0">
                      <Image
                        src={blockchain.icon}
                        alt={blockchain.name}
                        width={32}
                        height={32}
                        className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
                      />
                    </div>
                    <span
                      className={cn(
                        "text-white text-xs sm:text-sm font-medium whitespace-nowrap animate-fadeIn",
                        sidebarCollapsed ? "hidden lg:inline" : "inline"
                      )}
                    >
                      {blockchain.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-x-auto">
              <div className="min-w-[480px] p-4 sm:p-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-tertiary dark:border-white/10">
                      <th className="text-left pb-3 sm:pb-4 pr-4 text-foundation-black/60 dark:text-neutral-secondary font-medium text-xs sm:text-sm">
                        Contract Address
                      </th>
                      <th className="text-left pb-3 sm:pb-4 px-4 text-foundation-black/60 dark:text-neutral-secondary font-medium text-xs sm:text-sm">
                        Ticker
                      </th>
                      <th className="text-left pb-3 sm:pb-4 text-foundation-black/60 dark:text-neutral-secondary font-medium text-xs sm:text-sm">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {reserves.map((reserve, index) => {
                      const supply = circulationData.protocol?.[index]?.supply;
                      return (
                        <tr
                          key={index}
                          className="border-b border-neutral-tertiary/30 dark:border-white/5 last:border-0 hover:bg-neutral-tertiary/5 dark:hover:bg-white/5 transition-colors"
                        >
                          <td className="py-4 sm:py-5 pr-4">
                            <a
                              className="flex items-center gap-2 hover:underline"
                              href={contractAddressesLink[index]}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span className="text-foundation-black/60 dark:text-neutral-secondary font-mono text-xs sm:text-sm">
                                {/* {reserve.address} */}
                                {truncateText(contractAddresses[index], 10)}
                              </span>
                              {contractAddresses[index] !== "" && (
                                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-foundation-black/60 dark:text-neutral-secondary/60 flex-shrink-0 hover:text-brand-primary dark:hover:text-brand-primary transition-colors cursor-pointer" />
                              )}
                            </a>
                          </td>
                          <td className="py-4 sm:py-5 px-4">
                            <span className="text-foundation-black/60 dark:text-neutral-secondary text-xs sm:text-sm font-medium">
                              {reserve.ticker}
                            </span>
                          </td>
                          {/* <td className="py-4 sm:py-5">
                            {circulationData.protocol.map((pr, i) => (
                              <span
                                key={i}
                                className="text-foundation-black/60 dark:text-neutral-secondary text-xs sm:text-sm font-medium whitespace-nowrap"
                              >
                                {pr.supply}
                              </span>
                            ))}
                          </td> */}
                          <td className="py-4 sm:py-5">
                            <span className="text-foundation-black/60 dark:text-neutral-secondary text-xs sm:text-sm font-medium whitespace-nowrap">
                              {Number(supply ?? 0).toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-in;
        }
      `}</style>
    </section>
  );
};

export default TransparencyReserves;
