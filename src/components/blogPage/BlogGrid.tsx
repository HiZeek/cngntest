"use client";

import React, { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import Image from "next/image";
import Link from "next/link";
import { allBlogPosts } from "@/app/utils";

const BlogGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 68;

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= Math.min(3, totalPages); i++) {
      pages.push(i);
    }
    if (totalPages > 4) {
      pages.push(-1);
    }
    if (totalPages > 3) {
      pages.push(totalPages - 1);
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <section className="py-12 sm:py-16 bg-neutral-secondary dark:bg-foundation-primary">
      <div className="max-w-7xl px-3 sm:px-5 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {allBlogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="bg-white dark:bg-foundation-alternate rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow block"
            >
              <div className="h-64 bg-gradient-to-br from-neutral-tertiary to-neutral-disabled dark:from-neutral-inverse-secondary dark:to-neutral-inverse-tertiary overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={100}
                  height={100}
                  className="w-full h-full object-cover"
                  unoptimized
                  priority
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-semibold ${post.categoryColor}`}
                  >
                    {post.category}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {post.date}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
                  {post.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed lg:text-xl">
                  {post.excerpt}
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
                    {post.author}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                className={
                  currentPage === 1
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                }
              />
            </PaginationItem>

            {getPageNumbers().map((page, index) => (
              <PaginationItem key={index}>
                {page === -1 ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    onClick={() => setCurrentPage(page)}
                    isActive={currentPage === page}
                    className={
                      currentPage === page
                        ? "bg-brand-primary text-white hover:bg-brand-primary/90"
                        : "cursor-pointer"
                    }
                  >
                    {page}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                className={
                  currentPage === totalPages
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </section>
  );
};

export default BlogGrid;
