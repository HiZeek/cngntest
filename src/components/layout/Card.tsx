import Image from "next/image";
import React from "react";

interface CardProps {
  title: string;
  desc: string;
  iconHeader: string;
  iconDesc?: string;
}

const BusinessCard = ({ iconHeader, iconDesc, title, desc }: CardProps) => {
  return (
    <div className="flex flex-col lg:flex-row items-end lg:items-center gap-4">
      <div className="flex-1 space-y-4">
        <Image
          src={iconHeader}
          alt={title}
          width={32}
          height={32}
          className="w-8 h-8 object-contain dark:invert dark:brightness-0 dark:contrast-200"
        />
        <p className="text-xl sm:text-2xl lg:text-3xl font-bold font-display ">
          {title}
        </p>
        <p className="max-w-sm text-base lg:text-lg text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </div>

      {iconDesc && (
        <Image
          src={iconDesc}
          alt={title}
          width={112}
          height={112}
          className="w-28 h-28 object-contain "
        />
      )}
    </div>
  );
};

export default BusinessCard;
