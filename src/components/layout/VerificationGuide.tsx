"use client";

import React, { useEffect, useState } from "react";
import { User, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { API_URL } from "@/lib/apiUrl";

interface VerificationGuideProps {
  merchant?: boolean;
}

const VerificationGuide = ({ merchant }: VerificationGuideProps) => {
  const [activeTab, setActiveTab] = useState("Verification Guide");
  const [fee, setFee] = useState({
    cappedFee: 0,
    transactionFee: 0,
    verificationFee: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_URL}/services/fees`, {
          method: "GET",
        });
        const result = await response.json();

        if (result) {
          setFee({
            cappedFee: result.capFee,
            transactionFee: result.transactionFee,
            verificationFee: result.verificationFee,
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

  console.log("fee", fee);

  return (
    <div className="bg-transparent pt-20">
      <div
        className={`flex flex-col ${
          merchant ? "items-center" : "items-start"
        }  gap-0 max-w-[1540px] mx-auto px-4 md:px-6 pb-16 text-neutral-secondary`}
      >
        <div className="lg:px-6 mb-6 lg:mb-0">
          <div className="border-2 border-dashed border-brand2-primary lg:border-black lg:dark:border-brand2-primary border-b-0 w-full lg:w-fit py-4 lg:py-6 px-4 lg:px-20">
            <div className="flex border lg:dark:border-neutral-secondary">
              <Button
                variant="ghost"
                onClick={() => setActiveTab("Verification Guide")}
                className={`flex-1 lg:flex-none px-4 lg:px-8 py-4 lg:py-6 text-sm lg:text-base font-medium rounded-none transition-colors ${
                  activeTab === "Verification Guide"
                    ? "bg-brand-primary hover:bg-brand-primary/90 dark:hover:bg-brand-secondary"
                    : "text-neutral-inverse-primary"
                }`}
              >
                Verification Guide
              </Button>
              <Button
                variant="ghost"
                onClick={() => setActiveTab("cNGN Fees")}
                className={`flex-1 lg:flex-none px-4 lg:px-8 py-4 lg:py-6 text-sm lg:text-base font-medium rounded-none relative transition-colors ${
                  activeTab === "cNGN Fees"
                    ? "bg-brand-primary  hover:bg-brand-primary/90 dark:hover:bg-brand-secondary"
                    : "text-neutral-inverse-primary"
                }`}
              >
                cNGN Fees
              </Button>
            </div>
          </div>
        </div>

        {activeTab === "cNGN Fees" ? (
          <div className="bg-brand-primary rounded-3xl p-6 md:p-12 lg:p-16 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-6 lg:space-y-8">
                <h2 className="text-3xl md:text-5xl font-bold">cNGN Fees</h2>

                <p className="text-base lg:text-lg leading-relaxed">
                  This information provided is the current fixed, minimum and
                  maximum amount required for a fiat and cNGN deposit or
                  redemption.
                </p>
                <div className="p-1 bg-neutral-secondary/20 w-fit rounded-sm">
                  <Button className="text-brand-primary px-6 lg:px-8 py-4 lg:py-6 text-sm lg:text-base rounded-sm font-semibold bg-neutral-secondary hover:bg-neutral-tertiary transition-colors uppercase tracking-wide">
                    CREATE AN ACCOUNT
                  </Button>
                </div>
              </div>

              <div className="space-y-4 lg:space-y-6">
                <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-2xl p-5 lg:p-6 ">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 lg:mb-3">
                    {fee.transactionFee}%
                  </h3>
                  <p className="text-sm leading-relaxed">
                    Minimum fee for fiat and cNGN token withdrawal or deposit.
                  </p>
                </div>

                <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-2xl p-5 lg:p-6 ">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 lg:mb-3">
                    ₦{Number(fee.cappedFee).toLocaleString()}:
                  </h3>
                  <p className="text-sm leading-relaxed">
                    Maximum fee cap for fiat and cNGN token withdrawal or
                    deposit.
                  </p>
                </div>

                <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-2xl p-5 lg:p-6 ">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-2 lg:mb-3">
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                      ₦{Number(fee.verificationFee).toLocaleString()}
                    </h3>
                    <span className="bg-brand-secondary/50 shadow text-xs px-3 py-1">
                      Verification Fee
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    The verification fee is a non-refundable, one-time payment
                    that supports third-party verification costs. WrappedCBDC
                    may approve or deny applications in line with applicable
                    laws. We appreciate your understanding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-brand-primary rounded-2xl lg:rounded-3xl p-6 md:p-10 lg:p-16 w-full">
            <div className="grid grid-cols-1 xl:grid-cols-[40%_60%] gap-6 xl:gap-5">
              <div className="space-y-6 lg:space-y-8">
                <div className="flex items-end gap-3">
                  <h2 className="text-3xl md:text-5xl font-bold ">
                    Verification
                  </h2>

                  <div className="hidden lg:flex w-20 h-20 bg-neutral-secondary dark:bg-foundation-black rounded-full items-center justify-center">
                    <User className="w-10 h-10 text-brand-primary" />
                  </div>
                </div>

                <p className="text-sm md:text-base leading-relaxed ">
                  Verification is the procedure of setting up an account
                  holder&apos;s non-public or company identity. To use cNGN
                  offerings after setting up an account, you have to first
                  finish an account verification procedure.
                </p>

                <div className="p-1 bg-neutral-secondary/20 w-fit rounded-sm">
                  <Button className="text-brand-primary px-6 lg:px-8 py-4 lg:py-6 text-sm lg:text-base rounded-sm font-semibold bg-neutral-secondary hover:bg-neutral-tertiary transition-colors uppercase tracking-wide">
                    CREATE AN ACCOUNT
                  </Button>
                </div>

                <p className="text-xs md:text-sm leading-relaxed">
                  Our team will contact you by email if your confirmation is
                  successful or if there is any additional information to
                  complete your verification. If you have any questions about
                  this process feel free to{" "}
                  <a href="#" className="underline hover:">
                    contact cNGN Support
                  </a>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center">
                <div>
                  <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-xl p-3 border border-brand-inverse-border/20">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold text-neutral-secondary dark:text-neutral-tertiary">
                        01
                      </span>
                      <div>
                        <p className="text-sm leading-relaxed text-neutral-secondary dark:text-neutral-tertiary">
                          To get started, sign in to your cNGN account.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-px h-8 bg-gradient-to-b from-brand-inverse-border/40 to-transparent"></div>
                  </div>

                  <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-xl p-3 border border-brand-inverse-border/20">
                    <div className="flex items-center gap-4">
                      <div className="flex-1 pt-2 space-y-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-shrink-0">
                            <span className="text-2xl font-bold text-neutral-secondary dark:text-neutral-tertiary">
                              02
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-neutral-secondary dark:text-neutral-tertiary">
                            Then, go to the Verification page.
                          </p>
                        </div>

                        <div className="bg-foundation-black dark:bg-brand2-primary rounded-sm p-4">
                          <p className="text-sm text-neutral-secondary dark:text-neutral-tertiary mb-3">
                            Business Verification is available for businesses
                            and companies.
                          </p>
                          <div className="flex items-start gap-2">
                            <Info className="w-5 h-5 text-semantic-info-bold flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-xs text-neutral-secondary dark:text-neutral-tertiary ">
                                <span className="font-semibold">Note:</span>{" "}
                                Before proceeding to the next step in the
                                verification process, read all the requirements
                                carefully and check that you have all the
                                required documents.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-px h-8 bg-gradient-to-b from-brand-inverse-border/40 to-transparent"></div>
                  </div>

                  <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-xl p-3 border border-brand-inverse-border/20">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-neutral-secondary dark:text-neutral-tertiary">
                          03
                        </span>
                      </div>
                      <div className="flex-1 pt-2 space-y-4">
                        <p className="text-sm leading-relaxed text-neutral-secondary dark:text-neutral-tertiary">
                          After determining your eligibility for confirmation,
                          visit the deposit page, and follow the on-screen
                          instructions to pay the appropriate confirmation fee.
                        </p>

                        <div className="bg-foundation-black dark:bg-brand2-primary rounded-sm p-4">
                          <div className="flex items-start gap-2">
                            <Info className="w-5 h-5 text-semantic-info-bold flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-neutral-secondary dark:text-neutral-tertiary">
                              Before proceeding read carefully our{" "}
                              <span className="font-semibold text-neutral-secondary dark:text-neutral-tertiary">
                                fee page
                              </span>{" "}
                              to check the required verification fees and other
                              related information.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-xl p-3 border border-brand-inverse-border/20">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-neutral-secondary dark:text-neutral-tertiary">
                          04
                        </span>
                      </div>
                      <div className="flex-1 pt-2">
                        <p className="text-sm leading-relaxed text-neutral-secondary dark:text-neutral-tertiary">
                          Once you have paid the verification fee at one of the
                          created addresses, you will receive an email
                          confirming that the deposit has been received in your
                          account.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-px h-8 bg-gradient-to-b from-brand-inverse-border/40 to-transparent"></div>
                  </div>

                  <div className="bg-brand-secondary/20 backdrop-blur-sm rounded-xl p-3 border border-brand-inverse-border/20">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-neutral-secondary dark:text-neutral-tertiary">
                          05
                        </span>
                      </div>
                      <div className="flex-1 pt-2 space-y-4">
                        <p className="text-sm leading-relaxed text-neutral-secondary dark:text-neutral-tertiary">
                          Finally, you can proceed to complete the verification
                          stages. Once you have submitted them in full, our
                          compliance team will begin reviewing your request.
                        </p>

                        <div className="bg-foundation-black dark:bg-brand2-primary rounded-sm p-4">
                          <div className="flex items-start gap-2">
                            <Info className="w-5 h-5 text-semantic-info-bold flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-neutral-secondary dark:text-neutral-tertiary">
                              This is a manual procedure that can take anywhere
                              from a few days to a few weeks to complete.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationGuide;
