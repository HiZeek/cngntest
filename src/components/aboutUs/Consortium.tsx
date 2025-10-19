"use client";

import React from "react";
import { Globe, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { companies } from "@/app/utils";
import Container from "../ui/Container";

const Consortium = () => {
  return (
    <section className="relative bg-brand-primary dark:bg-brand-primary-dark overflow-hidden ">
      <Container className="bg-transparent">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] items-stretch ">
          <div className="h-full">
            {companies.map((company) => (
              <div key={company.id} className="relative">
                <div
                  className={`${company.bg} backdrop-blur-md p-6 sm:p-8 xl:px-20`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex items-center justify-center">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        width={40}
                        height={80}
                        className="w-[120px] object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-6">
                    {company.description}
                  </p>

                  <div className="flex flex-col lg:flex-row gap-3">
                    <Button
                      variant="outline"
                      className="rounded-full px-5 py-2 bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 transition-all"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Company&apos;s Website
                    </Button>

                    <Button
                      variant="outline"
                      className="rounded-full px-5 py-2 bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 transition-all"
                    >
                      <Linkedin className="w-4 h-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-full px-5 py-2 bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 transition-all"
                    >
                      <Image
                        src={"/assets/icon/xx.svg"}
                        alt="x logo"
                        width={16}
                        height={16}
                      />
                      X
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex relative">
            <Image
              src={"/assets/images/cngn_consortium.png"}
              alt="cngn"
              width={100}
              height={100}
              className="w-[561px] h-[863px]"
              unoptimized
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Consortium;
