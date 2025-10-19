"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { PlatformCard } from "../layout/PlatformCard";
import { platformsTwo } from "@/app/utils";

const Platforms = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const totalPages = Math.ceil(platformsTwo.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = platformsTwo.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section className="py-16 sm:py-24 bg-neutral-secondary dark:bg-foundation-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight">
            Get <span className="text-brand-primary">cNGN</span> on Your
            <br />
            Preferred Platform
          </h2>
          <Button
            variant="outline"
            className="rounded-full px-6 py-5 border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
          >
            SEE ALL <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {currentItems.map((platform) => (
            <PlatformCard
              key={platform.id}
              name={platform.name}
              logo={platform.logo}
              logoText={platform.logoText}
              bgColor={platform.bgColor}
              textColor={platform.textColor}
              tags={platform.tags}
              description={platform.description}
              url={platform.url}
            />
          ))}
        </div>

        {totalPages > 1 && (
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

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                )
              )}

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
        )}
      </div>
    </section>
  );
};

export default Platforms;
