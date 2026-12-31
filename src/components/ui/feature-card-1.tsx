"use client";

import * as React from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedFeatureCardProps
  extends Omit<HTMLMotionProps<"div">, "title"> {
  /** Sequence number, e.g., "01" */
  index?: string;
  /** Category label */
  category?: string;
  /** Feature title */
  tag: string;
  /** Feature description */
  title: React.ReactNode;
  /** Local image path */
  imageSrc: string;
  /** Optional object-position class for balanced cropping */
  imagePosition?: string;
  /** Subtle forest-green or neutral tone */
  color?: "forest" | "emerald" | "neutral";
}

const badgeStyles: Record<"forest" | "emerald" | "neutral", string> = {
  forest: "sm:bg-[#EFF4F2] sm:text-[#005450] sm:border-[#DCE6E1]",
  emerald: "sm:bg-emerald-50 sm:text-emerald-800 sm:border-emerald-200/80",
  neutral: "sm:bg-[#F8F7F4] sm:text-[#004D49] sm:border-[#E5E3DC]",
};

const AnimatedFeatureCard = React.forwardRef<
  HTMLDivElement,
  AnimatedFeatureCardProps
>(
  (
    {
      className,
      index,
      category,
      tag,
      title,
      imageSrc,
      imagePosition = "object-center",
      color = "forest",
      ...props
    },
    ref
  ) => {
    return (
      <motion.article
        ref={ref}
        className={cn(
          "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#DCE6E1] bg-white shadow-xs transition-all duration-200 hover:border-[#005450]/35 hover:shadow-md",
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        {...props}
      >
        <div className="p-0 sm:p-3 sm:pb-0">
          <div className="relative h-40 sm:h-auto sm:aspect-[16/10] w-full overflow-hidden rounded-none sm:rounded-xl bg-[#EFF4F2] sm:border sm:border-[#E5E3DC]/70">
            <Image
              src={imageSrc}
              alt={tag}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                "object-cover transition-transform duration-300 group-hover:scale-105",
                imagePosition
              )}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center text-center gap-1.5 sm:gap-2 p-4 sm:p-5 min-w-0">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {index && (
              <span className="text-[11px] font-bold tabular-nums text-[#005450]">
                {index} <span className="sm:hidden">&bull;</span>
              </span>
            )}
            <span
              className={cn(
                "inline-block sm:rounded-md sm:border sm:px-2.5 sm:py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#005450]",
                badgeStyles[color]
              )}
            >
              {category || tag}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#004D49] leading-snug break-words">
            {tag}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
            {title}
          </p>
        </div>
      </motion.article>
    );
  }
);
AnimatedFeatureCard.displayName = "AnimatedFeatureCard";

export { AnimatedFeatureCard };
