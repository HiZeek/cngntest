import { PlatformCardProps } from "@/app/utils";
import { MoveRight } from "lucide-react";
import Image from "next/image";

export const PlatformCard = ({
  name,
  logo,
  logoText,
  bgColor,
  textColor = "text-white",
  tags,
  description,
  url,
}: PlatformCardProps) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white dark:bg-gray-800 rounded-3xl p-3 shadow-sm hover:shadow-md transition-all group"
    >
      <div
        className={`${bgColor} relative rounded-2xl p-8 min-h-[160px] flex items-center justify-center mb-6`}
      >
        <div className="absolute top-4 right-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1.5 rounded-sm text-xs font-medium bg-white/20 backdrop-blur-sm text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {logo && (
            <Image
              src={logo}
              alt={name}
              width={36}
              height={36}
              className="w-40 h-20 object-contain"
              unoptimized
            />
          )}
          {logoText && (
            <h3 className={`text-2xl font-bold ${textColor}`}>{logoText}</h3>
          )}
        </div>
      </div>

      <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
        {description}
      </p>

      <div className="flex items-center justify-between text-gray-900 dark:text-gray-100 font-bold text-lg group-hover:text-blue-600 transition-colors">
        <span>{name}</span>
        <MoveRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </div>
    </a>
  );
};
