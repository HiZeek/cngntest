"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Facebook, Linkedin, Mail, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

import BlogGrid from "@/components/blogPage/BlogGrid";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";

const BlogDetail = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-neutral-secondary dark:bg-foundation-primary min-h-screen">
      <section className="py-8 sm:py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-semibold text-brand2-primary">
                Resource
              </span>
              <span className="text-sm text-muted-foreground">
                March 14, 2025
              </span>
            </div>

            <h1 className="max-w-2xl text-3xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight mb-8">
              How cNGN is Revolutionizing Digital Transactions
            </h1>
          </div>

          <div className="rounded-3xl overflow-hidden mb-8">
            <div className="w-full h-64 sm:h-96 bg-gradient-to-br from-neutral-tertiary to-neutral-disabled dark:from-neutral-inverse-secondary dark:to-neutral-inverse-tertiary">
              <Image
                src="/assets/images/blogdetail1.png"
                alt="Tech workspace"
                width={1200}
                height={600}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 mb-8 pb-8 border-b border-neutral-tertiary dark:border-neutral-inverse-primary">
            <span className="text-sm font-medium text-muted-foreground mr-2">
              Share Post:
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 rounded-lg hover:bg-brand-primary/10 hover:text-brand-primary"
            ></Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 rounded-lg hover:bg-blue-600/10 hover:text-blue-600"
            >
              <Facebook className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 rounded-lg hover:bg-blue-700/10 hover:text-blue-700"
            >
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 rounded-lg hover:bg-red-600/10 hover:text-red-600"
            >
              <Mail className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopyLink}
              className="w-9 h-9 rounded-lg hover:bg-neutral-tertiary dark:hover:bg-neutral-inverse-primary"
            >
              {copied ? (
                <Check className="w-5 h-5 text-semantic-success-primary" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </Button>
          </div>

          <article className="prose prose-lg max-w-none">
            <section className="mb-8">
              <p className="text-2xl font-medium text-foundation-black dark:text-neutral-secondary mb-4">
                Introduction
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4 xl:text-lg">
                In an era where digital transformation is reshaping industries,
                the financial sector is no exception. Blockchain technology, the
                backbone of this transformation, promises to redefine how we
                conduct transactions. At the forefront of this revolution is
                cNGN, a digital currency poised to make global finance faster,
                more affordable, and highly adaptable.
              </p>
            </section>

            <section className="mb-8">
              <p className="text-2xl font-medium text-foundation-black dark:text-neutral-secondary mb-4">
                Section 1
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4 xl:text-lg">
                The Promise of Blockchain Technology offers a decentralized and
                transparent ledger system, ensuring secure and efficient
                transactions. Unlike traditional financial systems, which rely
                on intermediaries and are prone to delays and high fees,
                blockchain provides a streamlined process that reduces costs and
                enhances transaction speed.
              </p>
            </section>

            <section className="mb-8">
              <p className="text-2xl font-medium text-foundation-black dark:text-neutral-secondary mb-4">
                Section 2: What Sets cNGN Apart? cNGN stands out in the crowded
                digital currency market with its unique features:
              </p>

              <ul className="list-disc pl-5 space-y-3 mb-4 text-muted-foreground leading-relaxed">
                <li>
                  Seamless Transactions: cNGN enables instant transactions
                  across borders, eliminating the need for multiple
                  intermediaries and reducing the time taken for funds to
                  transfer.
                </li>
                <li>
                  Cost-Effectiveness: Traditional financial transactions often
                  incur high fees. cNGN&apos;s blockchain-based system
                  significantly lowers these costs, making it an attractive
                  option for both individuals and businesses.
                </li>
                <li>
                  Adaptability: cNGN is designed to be flexible, catering to the
                  needs of various users, from small businesses to large
                  financial institutions. Its scalable nature ensures it can
                  grow alongside the evolving financial landscape.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <p className="text-2xl font-medium text-foundation-black dark:text-neutral-secondary mb-4">
                Conclusion:
              </p>
              <p className="text-muted-foreground leading-relaxed">
                cNGN is not just a digital currency; it&apos;s a gateway to a
                new era of financial operations. By leveraging the power of
                blockchain technology, cNGN is set to revolutionize how we think
                about money and transactions. Stay tuned to the cNGN Blog for
                more updates and insights as we continue to lead the charge in
                transforming global finance.
              </p>
            </section>
          </article>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-neutral-tertiary dark:border-neutral-inverse-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-start mb-12">
            <span className="text-foundation-black dark:text-neutral-secondary">
              Explore more{" "}
            </span>
            <span className="text-brand-primary">cNGN</span>
            <span className="text-foundation-black dark:text-neutral-secondary">
              {" "}
              Blog
            </span>
          </h2>

          <BlogGrid />
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
};

export default BlogDetail;
