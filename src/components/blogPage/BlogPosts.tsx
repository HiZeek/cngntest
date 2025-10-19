"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/app/utils";
import Image from "next/image";
import Link from "next/link";

const BlogPosts = () => {
  const [activeFilter, setActiveFilter] = useState("All Posts");

  const filters = ["All Posts", "Blog Post", "Research"];

  return (
    <section className="py-12 sm:py-16 bg-neutral-secondary dark:bg-foundation-primary">
      <div className="max-w-7xl px-3 sm:px-5 mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-12">
          <div className="flex gap-2 sm:gap-3">
            {filters.map((filter) => (
              <Button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-brand-primary text-white hover:bg-brand-primary/90"
                    : "bg-white dark:bg-foundation-alternate text-foundation-black dark:text-neutral-secondary border border-neutral-tertiary dark:border-neutral-inverse-primary hover:bg-neutral-tertiary dark:hover:bg-neutral-inverse-secondary"
                }`}
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search"
              className="w-full sm:w-80 pl-12 pr-4 py-3 rounded-full border border-neutral-tertiary dark:border-neutral-inverse-primary bg-white dark:bg-foundation-alternate text-foundation-black dark:text-neutral-secondary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">
          <Link
            href={`/blog/${blogPosts[0].id}`}
            className="bg-white dark:bg-foundation-alternate rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow block"
          >
            <div className="h-64 bg-gradient-to-br from-brand2-secondary via-brand2-tertiary to-neutral-tertiary dark:from-brand2-primary/30 dark:to-neutral-inverse-secondary flex items-center justify-center">
              <Image
                src="/assets/images/blog1.png"
                alt="hanging icons"
                width={60}
                height={60}
                className="w-[13rem] h-[13rem]"
                unoptimized
                priority
              />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span
                  className={`text-sm font-semibold ${blogPosts[0].categoryColor}`}
                >
                  {blogPosts[0].category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {blogPosts[0].date}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
                {blogPosts[0].title}
              </h3>

              <p className="text-muted-foreground leading-relaxed lg:text-xl">
                {blogPosts[0].excerpt}
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center">
                  <Image
                    src="/assets/icon/cngn.svg"
                    alt="cNGN icon"
                    width={8}
                    height={8}
                    className="w-8 h-8"
                    unoptimized
                    priority
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {blogPosts[0].author}
                </span>
              </div>
            </div>
          </Link>

          <div className="space-y-6">
            {blogPosts.slice(1).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="bg-white dark:bg-foundation-alternate rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow block"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`text-sm font-semibold ${post.categoryColor}`}
                  >
                    {post.category}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {post.date}
                  </span>
                </div>

                <h3 className="max-w-sm text-xl sm:text-2xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight mb-3">
                  {post.title}
                </h3>

                <p className="max-w-lg text-muted-foreground leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center">
                    <Image
                      src="/assets/icon/cngn.svg"
                      alt="cNGN icon"
                      width={8}
                      height={8}
                      className="w-8 h-8"
                      unoptimized
                      priority
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {post.author}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;
