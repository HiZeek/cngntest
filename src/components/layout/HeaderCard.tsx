import React from "react";

interface HeaderCardProps {
  title: string;
  publishedDate?: string;
}

const HeaderCard = ({
  title,
  publishedDate = "January 4, 2024",
}: HeaderCardProps) => {
  return (
    <section className="relative bg-brand-primary dark:bg-brand-primary-dark py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[6.2rem] font-extrabold text-white leading-tight mb-6">
          {title}
        </h1>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
          <span className="text-sm font-medium text-white">
            Published On {publishedDate}
          </span>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
};

export default HeaderCard;
