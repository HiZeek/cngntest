"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { auditData, Year } from "@/app/utils";


const SmartContractAudit = () => {
  const [selectedYear, setSelectedYear] = useState<Year>("2025");

  const years: Year[] = ["2025", "2024", "2023"];

  return (
    <section className="bg-brand-primary py-16 sm:py-24 relative overflow-hidden">
     <div className="max-w-screen-2xl px-3 sm:px-5 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] justify-between items-center mb-12">
          <div>
            <h2 className="text-white text-5xl sm:text-6xl font-bold font-display mb-6 leading-tight">
              Smart Contract Audit
            </h2>
            <p className="max-w-3xl text-white/80 text-base leading-relaxed">
              cNGN is built on the foundation of multiple, rigorous smart
              contract audits. We continuously partner with leading security
              experts and institution to ensure the highest level of protection
              across the various blockchain networks that cNGN is deployed.
            </p>
          </div>

          <div className="hidden lg:flex justify-center lg:justify-end">
            <Image
              src={"/assets/images/folder.png"}
              alt=""
              width={30}
              height={30}
              className="w-[12rem] h-[12rem]"
              unoptimized
              priority
            />
          </div>
        </div>

        <div className="relative bg-foundation-black rounded-3xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 left-0 rotate-3">
            <Image
              src={"/assets/images/certified.png"}
              alt=""
              width={30}
              height={30}
              className="w-[7rem] h-[7rem]"
              unoptimized
              priority
            />
          </div>

          <div className="flex justify-end mb-8">
            <div className="relative bg-white/10 rounded-sm">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value as Year)}
                className="appearance-none bg-transparent text-white text-xl font-bold font-display pr-12 pl-4 py-2 border-none outline-none cursor-pointer"
              >
                {years.map((year) => (
                  <option
                    key={year}
                    value={year}
                    className="bg-foundation-black"
                  >
                    {year}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 text-white pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {auditData[selectedYear].map((audit, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-2xl p-6 flex justify-between items-center min-h-[160px]"
              >
                <div>
                  <Image
                    src={audit.icon}
                    alt=""
                    width={30}
                    height={30}
                    className="w-8 h-8"
                    unoptimized
                    priority
                  />

                  <h3 className="text-white text-base md:text-xl font-bold font-display mt-3 mb-1">
                    {audit.company}
                  </h3>

                  <h5 className="text-white/60 text-sm ">{audit.date}</h5>
                </div>

                <div className="">
                  <Button
                    variant="outline"
                    className="w-fit rounded-full border-2 border-brand-primary dark:border-brand-primary bg-transparent dark:bg-transparent hover:bg-transparent text-brand-primary hover:text-brand-primary transition-all duration-300 px-3 py-4 md:py-6 text-base md:text-lg "
                  >
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartContractAudit;
