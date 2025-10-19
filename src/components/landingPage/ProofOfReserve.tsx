"use client";
import React, { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icons } from "../ui/icon";
import { API_BASE_URL } from "@/lib/baseUrl";
import { getCurrentDate } from "@/lib/getCurrentDate";
import Image from "next/image";

interface CirculationData {
  inCirculation: number;
  ofHolders: number;
  onChainTransactions: number;
  tradingVolumeInADay: number;
  tradingVolume: number;
}

const ProofOfReserve = () => {
  const [circulationData, setCirculationData] = useState<CirculationData>({
    inCirculation: 0,
    ofHolders: 0,
    onChainTransactions: 0,
    tradingVolumeInADay: 0,
    tradingVolume: 0,
  });

  const formatFigures = (n: number) => {
    if (n < 1e3) return n;
    if (n >= 1e3 && n < 1e6) return +(n / 1e3).toFixed(1) + "K";
    if (n >= 1e6 && n < 1e9) return +(n / 1e6).toFixed(1) + "M";
    if (n >= 1e9 && n < 1e12) return +(n / 1e9).toFixed(1) + "B";
    if (n >= 1e12 && n < 1e15) return +(n / 1e12).toFixed(1) + "T";
    if (n >= 1e15) return +(n / 1e15).toFixed(1) + "Q";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/explorer/stats`, {
          method: "GET",
        });
        const result = await response.json();

        if (result) {
          setCirculationData({
            inCirculation: result.totals.totalSuply,
            ofHolders: result.totals.totalHolders,
            onChainTransactions: result.totals.totalTxCount,
            tradingVolumeInADay: result.totals.todayVolume,
            tradingVolume: result.totals.totalVolume,
          });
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

  const metrics = [
    {
      value: `~${formatFigures(circulationData.inCirculation)}`,
      label: "cNGN in circulation",
      date: "as of September 3, 2025",
    },
    {
      value: `~${formatFigures(circulationData.tradingVolume)}`,
      label: "Total Traded Volume",
      date: "as of September 3, 2025",
    },
    {
      value: `~${formatFigures(circulationData.tradingVolumeInADay)}`,
      label: "24hr Trading Volume",
      date: "as of September 3, 2025",
    },
    {
      value: circulationData.onChainTransactions.toLocaleString(),
      label: "Total Onchain Trnx Count",
      date: "as of September 3, 2025",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-foundation-primary px-10">
      <Container className="relative bg-neutral-secondary dark:bg-foundation-alternate lg:px-20 py-20 rounded-lg">
        <div className="absolute top-0 right-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-tr-lg rounded-bl-lg bg-[#6F25F90D]">
            <Image
              src="/assets/images/sec_logo.png"
              alt="logo"
              width={26}
              height={26}
            />
            <span className="text-[10px] font-extrabold text-neutral-inverse-primary dark:text-white PPFormula">
              Under SEC Nigeria Provisional License
            </span>
          </div>
        </div>

        <div className="pt-5 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex text-xs items-center gap-2 px-2.5 py-1.5 rounded-full border border-neutral-disabled mb-6">
              <p className="font-medium bg-brand2-primary-text py-[3px] px-2.5 rounded-full text-white">
                cNGN
              </p>
              <p className="font-medium text-neutral-tertiary-text dark:text-white BasisGro">
                PROOF OF FUNDS
              </p>
            </div>

            <h2 className="text-[50px] font-extrabold font-display mb-6 leading-tight text-black dark:text-white max-w-[330px] w-full">
              Proof Of Reserve
            </h2>

            <p className="max-w-sm text-base text-neutral-tertiary-text dark:text-white leading-relaxed mb-20 font-medium">
              The value of our reserves are audited and published monthly. This
              matches or exceeds the value of all cNGN in circulation.
            </p>

            <div className="flex flex-col gap-y-9">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "max-w-xs rounded-full border-brand-primary dark:border-white text-brand-primary dark:text-white hover:bg-brand-tertiary btn-shadow TTHoves"
                )}
              >
                PROOF OF FUNDS
              </Link>
              <a
                href="https://bit.ly/cNGNAttestation"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "max-w-xs rounded-full border-brand-primary btn-shadow text-white TTHoves"
                )}
              >
                <Icons.download className="w-5 h-5" />
                ATTESTATION REPORT
              </a>
            </div>
          </div>

          <div className="space-y-8">
            {metrics.slice(0, 2).map((metric, index) => (
              <div
                key={index}
                className="border-b border-neutral-tertiary-text dark:border-neutral-inverse-primary pb-6"
              >
                <h3 className="text-4xl font-extrabold font-display text-brand-primary lg:text-foundation-black dark:text-neutral-secondary lg:dark:text-brand-primary mb-2">
                  {metric.value}
                </h3>
                <p className="text-base font-medium text-neutral-inverse-primary dark:text-white mb-1">
                  {metric.label}
                </p>
                <p className="text-sm text-neutral-tertiary-text dark:text-white">
                  as of {getCurrentDate()}
                </p>
              </div>
            ))}

            <div className="grid grid-cols-2 gap-6 divide-x divide-neutral-tertiary-text dark:divide-neutral-inverse-primary">
              {metrics.slice(2).map((metric, index) => (
                <div key={index + 2} className={index === 1 ? "md:pl-6" : ""}>
                  <h3 className="text-4xl font-extrabold font-display text-brand-primary lg:text-foundation-black dark:text-neutral-secondary lg:dark:text-brand-primary mb-2">
                    {metric.value}
                  </h3>
                  <p className="text-base font-medium text-neutral-inverse-primary dark:text-white mb-1">
                    {metric.label}
                  </p>
                  <p className="text-sm text-neutral-tertiary-text dark:text-white">
                    as of {getCurrentDate()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProofOfReserve;
