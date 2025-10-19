"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { colors } from "@/app/utils";

const ColorPallete = () => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <section className="bg-neutral-secondary dark:bg-foundation-primary py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 ">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foundation-black dark:text-neutral-secondary mb-6">
          Color Palette
        </h2>
        <p className="text-muted-foreground leading-relaxed text-base sm:text-lg max-w-4xl mb-12">
          Anchored by Lavender Indigo as the primary color, cNGN&apos;s palette
          is designed to be cohesive and recognizable, reflecting our values
          while evoking emotions and associations that resonate with our
          audience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {colors.map((color) => (
            <div
              key={color.id}
              className={`${color.bgColor} rounded-sm p-8 min-h-[280px] flex flex-col justify-between text-white relative group transition-all hover:shadow-lg`}
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  {color.name}
                </h3>
                <p className="text-sm sm:text-base mb-2 font-mono">
                  {color.rgb}
                </p>
                <p className="text-sm sm:text-base font-mono font-semibold">
                  {color.hex}
                </p>
              </div>

              <button
                onClick={() => handleCopyColor(color.hex)}
                className="self-end w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              >
                {copiedColor === color.hex ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          className="rounded-full px-8 py-3 h-auto text-base font-semibold uppercase tracking-wide border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
        >
          See Brand Guide
        </Button>
      </div>
    </section>
  );
};

export default ColorPallete;
